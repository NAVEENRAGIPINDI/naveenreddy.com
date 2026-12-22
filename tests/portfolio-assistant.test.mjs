import test from 'node:test';
import assert from 'node:assert/strict';
import { reserve } from '../assistant/quota.mjs';
import { matchQuestion, topics } from '../guide-topics.js';

function memory() {
  const records = new Map();
  return {
    records,
    async list({prefix}) {
      return {blobs:[...records.keys()].filter(k=>k.startsWith(prefix)).map(key=>({key}))};
    },
    async get(key) { return records.get(key) ?? null; },
    async setJSON(key,value,options) {
      assert.equal(options.onlyIfNew,true);
      if (records.has(key)) return {modified:false};
      records.set(key,value);
      return {modified:true};
    }
  };
}
const midnight = Date.parse('2026-12-23T00:00:00+05:30');

test('concurrent requests from one IP take at most five tickets',async () => {
  const store=memory();
  const attempts=await Promise.all(Array.from({length:12},()=>reserve(store,'192.0.2.1',()=>midnight+90000)));
  assert.equal(attempts.filter(s=>s==='ok').length,5);
  assert.equal(store.records.size,5);
  assert.equal(JSON.stringify([...store.records]).includes('192.0.2.1'),false);
  assert.equal(await reserve(store,'192.0.2.2',()=>midnight+90001),'ok');
});
test('rolling minute spans midnight IST',async () => {
  const store=memory();
  for(let i=0;i<5;i++) assert.equal(await reserve(store,'a',()=>midnight-1000),'ok');
  assert.equal(await reserve(store,'a',()=>midnight+58999),'minute');
  assert.equal(await reserve(store,'a',()=>midnight+59000),'ok');
});
test('global cap survives a race for ticket 30, then resets at midnight IST',async () => {
  const store=memory();
  const before=()=>midnight-1000;
  for(let i=0;i<29;i++) assert.equal(await reserve(store,'visitor'+i,before),'ok');
  const attempts=await Promise.all(Array.from({length:10},(_,i)=>reserve(store,'race'+i,before)));
  assert.equal(attempts.filter(s=>s==='ok').length,1);
  assert.equal(await reserve(store,'other',before),'daily');
  assert.equal(await reserve(store,'other',()=>midnight),'ok');
});
test('fail closed on unavailable storage, missing IP or stale listings',async () => {
  await assert.rejects(reserve({},'a'));
  await assert.rejects(reserve(memory(),''));
  const store=memory();
  store.list=async()=>({blobs:[]});
  assert.equal(await reserve(store,'a'),'ok');
  assert.equal(await reserve(store,'a'),'busy');
});
test('local guide knows employers and handles sensitive questions directly',()=>{
  for (const [q,key] of [['Bambino','bambino'],['ITrend','itrend'],['Amagi','amagi'],
    ['salary and experience','private'],['CSV import','migration'],['vendor approval','approvals'],
    ['where is his CV','resume'],['what are his certifications','certifications']]) {
    assert.equal(matchQuestion(q),key);
    assert.ok(topics[key][1]);
  }
});