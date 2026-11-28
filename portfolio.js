const root = document.documentElement;
const language = document.querySelector('#language');
function setLanguage(value){
  root.dataset.lang = value;
  root.lang = value === 'en' ? 'en' : 'zh-CN';
  language.textContent = value === 'en' ? '中文' : 'EN';
  try { localStorage.setItem('lizhushi-language', value); } catch {}
}
try {
  if(localStorage.getItem('lizhushi-language') === 'en') setLanguage('en');
} catch {}
language.addEventListener('click', () => setLanguage(root.dataset.lang === 'en' ? 'zh' : 'en'));

const viewer = document.querySelector('#viewer');
const large = viewer?.querySelector('img');
const counter = viewer?.querySelector('output');
let frames = [];
let current = 0;
function show(index){
  current = (index + frames.length) % frames.length;
  large.src = frames[current].href;
  large.alt = frames[current].querySelector('img').alt;
  counter.textContent = (current + 1) + ' / ' + frames.length;
}
if(typeof viewer?.showModal === 'function'){
  document.querySelector('#work').addEventListener('click', event => {
    const frame = event.target.closest('[data-frame]');
    if(!frame || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    frames = Array.from(frame.parentElement.querySelectorAll('[data-frame]'));
    show(frames.indexOf(frame));
    viewer.showModal();
  });
  viewer.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(current + Number(button.dataset.step)));
  });
  viewer.addEventListener('keydown', event => {
    if(event.key === 'ArrowLeft') show(current - 1);
    if(event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => {
    if(event.target === viewer) viewer.close();
  });
}
