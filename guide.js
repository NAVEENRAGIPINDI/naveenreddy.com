import { topics, starters, matchQuestion } from './guide-topics.js?v=1';

const get = id => document.getElementById('guide-' + id);
const dialog = document.getElementById('guide');
const launch = get('launch');
const input = get('input');
const log = get('log');
const body = dialog.querySelector('.guide-body');
const related = {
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
function answer(key,question,fromSuggestion=false) {
  const [,text,href,label,index] = topics[key];
  const turn = element('div','','guide-turn');
  const reply = element('div','','guide-answer');
  reply.append(element('p',text));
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
  if (fromSuggestion) body.focus({preventScroll:true});
  else input.focus({preventScroll:true});
  body.scrollTop += turn.getBoundingClientRect().top - body.getBoundingClientRect().top - 16;
}
function clearConversation() {
  log.replaceChildren();
  get('intro').hidden = false;
  input.value = '';
  suggest(starters);
  body.scrollTop = 0;
}
get('form').addEventListener('submit',event => {
  event.preventDefault();
  const question = input.value.trim();
  input.value = '';
  if (question) answer(matchQuestion(question),question);
});
get('reset').addEventListener('click', () => {
  clearConversation();
  body.focus();
});
get('close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => launch.focus({preventScroll:true}));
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
