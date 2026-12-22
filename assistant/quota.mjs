import { createHmac, randomBytes } from 'node:crypto';

const DAY = 86400000;
const MINUTE = 60000;
const IST = 19800000;
const dayOf = ms => Math.floor((ms + IST) / DAY);
const digest = (ip, salt) => createHmac('sha256',salt).update(ip).digest('hex');

// Each day has exactly 30 immutable tickets. No overwriting a shared counter.
// Acquire the first unused ticket atomically. A competing invocation must
// recheck IP usage before claiming the next ticket. Never refund on a timeout.
async function tickets(store, day) {
  const prefix = 'day/' + day + '/';
  const {blobs} = await store.list({prefix});
  return Promise.all(blobs.map(async ({key}) => {
    const item = await store.get(key,{type:'json'});
    if (!item || !Number.isSafeInteger(item.time) || !item.salt || !item.tag) {
      throw Error('Invalid ticket');
    }
    return {key,...item};
  }));
}

export async function reserve(store, ip, clock = Date.now) {
  if (!ip) throw Error('Missing visitor identity');
  const start = clock();
  const day = dayOf(start);
  const prefix = 'day/' + day + '/';
  // During the first minute, include the tail of the preceding IST day.
  const previous = dayOf(start - MINUTE) === day ? [] : await tickets(store, day-1);
  for (let attempt=0; attempt<6; attempt++) {
    const today = await tickets(store,day);
    if (today.length >= 30) return 'daily';
    const now = clock();
    if (dayOf(now) !== day) return 'busy';
    const recent = [...previous,...today].filter(t =>
      t.time > now - MINUTE && t.tag === digest(ip,t.salt));
    if (recent.length >= 5) return 'minute';
    const keys = new Set(today.map(t=>t.key));
    let index=0;
    while (keys.has(prefix + index)) index++;
    if (index >= 30) return 'daily';
    const salt = randomBytes(24).toString('hex');
    const ticket = {time:now, salt, tag:digest(ip,salt)};
    const result = await store.setJSON(prefix + index,ticket,{onlyIfNew:true});
    if (result.modified === true) {
      return dayOf(clock()) === day ? 'ok' : 'busy';
    }
  }
  return 'busy';
}