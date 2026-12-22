import { topics, starters, matchQuestion } from './guide-topics.js?v=2';

const get = id => document.getElementById('guide-' + id);
const dialog = document.getElementById('guide');
const launch = get('launch');
const input = get('input');
const log = get('log');
const body = dialog.querySelector('.guide-body');
const endpoint = 'https://naveenragipindi-portfolio-ai.netlify.app/api/portfolio-chat';
let active = null;
let previous = [];
const related = {
  bambino:['migration','approvals','finance'],
  itrend:['integrations','inventory','experience'],
  amagi:['finance','reporting','admin'],
  fit:['experience','certifications','contact'],
  skills:['integrations','reporting','inventory','technical'],
  experience:['skills','certifications','resume'],
  cases:['approvals','finance','p2p'],
  profile:['experience','skills','availability'],
  integrations:['inventory','technical','contact'],
  certifications:['experience','resume','contact'],
  contact:['availability','resume'],
  resume:['experience','contact'],
  guide:starters, help:starters
};
function element(tag, text, style) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (style) node.className = style;
  return node;
}
function suggest(keys) {
  get('topics').replaceChildren(...keys.map(key => {
    const button = element('button',topics[key][0]);
    button.type = 'button';
    button.addEventListener('click', () => answer(key,topics[key][0],true));
    return button;
  }));
}
function jump(link,href,index) {
  if (href.endsWith('.pdf')) {
    link.download = '';
    return;
  }
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    dialog.close();
    if (target.tagName === 'DETAILS') target.open = true;
    if (index !== undefined) {
      document.querySelectorAll('.process').forEach((panel,j) => panel.open = j === index);
    }
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
    if (location.hash !== href) location.hash = href;
    else target.scrollIntoView({block:'start'});
  });
}
function answer(key,question,fromSuggestion=false,generated='',notice='') {
  const [,text,href,label,index] = topics[key];
  const turn = element('div','','guide-turn');
  const reply = element('div','','guide-answer');
  reply.append(element('small',generated ? 'Claude' : 'Portfolio guide','guide-source'));
  if (notice) reply.append(element('p',notice,'guide-notice'));
  reply.append(element('p',generated || text));
  if (href) {
    const link = element('a',label);
    link.href = href;
    jump(link,href,index);
    reply.append(link);
  }
  turn.append(element('p',question,'guide-question'),reply);
  get('intro').hidden = true;
  if (log.childElementCount >= 10) log.firstElementChild.remove();
  log.append(turn);
  suggest(related[key] || ['p2p','o2c','r2r','contact'].filter(k=>k!==key));
  if (fromSuggestion) {
    previous = [question];
    body.focus({preventScroll:true});
  }
  else input.focus({preventScroll:true});
  body.scrollTop += turn.getBoundingClientRect().top - body.getBoundingClientRect().top - 16;
}
const pending = element('p','Asking Claude…','guide-pending');
pending.setAttribute('role','status');
function busy(value) {
  input.readOnly = value;
  dialog.querySelector('#guide-form button').disabled = value;
  get('topics').hidden = value;
  if (value) {
    get('intro').hidden = true;
    log.after(pending);
    body.scrollTop = body.scrollHeight;
  } else {
    pending.remove();
    get('intro').hidden = Boolean(log.childElementCount);
  }
}
function cancel() {
  if (!active) return;
  active.abort();
  active = null;
  busy(false);
}
async function ask(question) {
  const key = matchQuestion(question);
  if (key === 'private' || key === 'guide' || !get('online').checked) {
    previous = [];
    answer(key,question);
    return;
  }
  const controller = new AbortController();
  active = controller;
  busy(true);
  const timeout = setTimeout(()=>controller.abort(),16000);
  let generated = '';
  let notice = 'Claude is unavailable. Showing the local guide.';
  try {
    const result = await fetch(endpoint,{
      method:'POST', mode:'cors', credentials:'omit', redirect:'error',
      headers:{'Content-Type':'application/json'}, referrerPolicy:'no-referrer',
      signal:controller.signal, body:JSON.stringify({question,previous})
    });
    const data = await result.json();
    if (active !== controller) return;
    if (result.ok && typeof data.answer === 'string' && data.answer.trim()) {
      generated = data.answer;
      previous = [...previous,question].slice(-2);
      notice = '';
    } else if (data.error === 'daily') {
      notice = 'Daily Claude limit reached. Resets at midnight IST.';
    } else if (data.error === 'minute') {
      notice = 'Please wait a minute before asking Claude again.';
    }
  } catch {
    // Network failures, timeouts and invalid responses all use the local guide.
  } finally {
    clearTimeout(timeout);
    if (active === controller) {
      active = null;
      busy(false);
      const source = generated && key === 'help' && previous.length > 1
        ? matchQuestion(previous[0]) : key;
      answer(source,question,false,generated,notice);
    }
  }
}
get('online').addEventListener('change',()=>{
  cancel();
  previous = [];
  get('privacy').textContent = get('online').checked
    ? 'Claude via Netlify receives your question and up to two earlier questions. Skip sensitive details.'
    : 'Local guide only. Your questions stay in this tab.';
});
function clearConversation() {
  cancel();
  previous = [];
  log.replaceChildren();
  get('intro').hidden = false;
  input.value = '';
  suggest(starters);
  body.scrollTop = 0;
}
get('form').addEventListener('submit',event => {
  event.preventDefault();
  if (active) return;
  const question = input.value.trim();
  input.value = '';
  if (question) ask(question);
});
get('reset').addEventListener('click', () => {
  clearConversation();
  body.focus();
});
get('close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  cancel();
  launch.focus({preventScroll:true});
});
launch.addEventListener('click', () => {
  dialog.showModal();
  if (matchMedia('(pointer:fine)').matches) input.focus({preventScroll:true});
});
function adaptLauncher() {
  launch.classList.toggle('compact',window.scrollY > 60);
}
if (typeof dialog.showModal === 'function') {
  clearConversation();
  launch.hidden = false;
  adaptLauncher();
  window.addEventListener('scroll',adaptLauncher,{passive:true});
}
