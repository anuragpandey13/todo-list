const input = document.getElementById('input');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('list');
const empty = document.getElementById('empty');
const badge = document.getElementById('badge');
const tip = document.getElementById('tip');

// Greeting and date
const now = new Date();
const h = now.getHours();
document.getElementById('greet').textContent =
  h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
document.getElementById('date').textContent =
  now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

function update(bump) {
  const n = list.querySelectorAll('.task:not(.removing)').length;
  badge.textContent = n;
  empty.style.display = n ? 'none' : 'block';
  tip.style.display = n ? 'block' : 'none';
  if (bump) {
    badge.classList.add('bump');
    setTimeout(() => badge.classList.remove('bump'), 220);
  }
}

const STORE = 'my-tasks-v1';
let tasks = [];

function save() {
  try { localStorage.setItem(STORE, JSON.stringify(tasks)); } catch (e) {}
}
function load() {
  try { tasks = JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) { tasks = []; }
}

function timeLabel(ts) {
  return 'Added ' + new Date(ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function buildItem(t) {
  const li = document.createElement('li');
  li.className = 'task';
  li.dataset.id = t.id;
  li.tabIndex = 0;
  li.setAttribute('role', 'button');
  li.setAttribute('aria-label', 'Remove task: ' + t.text);

  const dot = document.createElement('span');
  dot.className = 'dot';
  const text = document.createElement('span');
  text.className = 'text';
  text.textContent = t.text;
  const meta = document.createElement('small');
  meta.className = 'meta';
  meta.textContent = timeLabel(t.time);
  text.append(meta);
  const x = document.createElement('span');
  x.className = 'x';
  x.textContent = '\u00d7';

  li.append(dot, text, x);
  return li;
}

function addTask() {
  const value = input.value.trim();
  if (!value) {
    const bar = document.querySelector('.add');
    bar.classList.remove('shake'); void bar.offsetWidth; bar.classList.add('shake');
    input.focus();
    return;
  }
  const t = { id: Date.now() + Math.random(), text: value, time: Date.now() };
  tasks.unshift(t);
  save();
  list.prepend(buildItem(t));
  input.value = '';
  input.focus();
  update(true);
}

function confetti(el) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el.getBoundingClientRect();
  const colors = ['#5b6cff', '#ff7a59', '#22c2a0', '#ffb020', '#e552c7'];
  for (let i = 0; i < 16; i++) {
    const c = document.createElement('i');
    c.className = 'confetti';
    c.style.background = colors[i % colors.length];
    c.style.left = (r.left + r.width / 2) + 'px';
    c.style.top = (r.top + r.height / 2) + 'px';
    document.body.append(c);
    const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 80;
    c.animate([
      { transform: 'translate(0,0) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 40}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }
    ], { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => c.remove();
  }
}

function removeTask(li) {
  if (li.classList.contains('removing')) return;
  confetti(li);
  tasks = tasks.filter(t => String(t.id) !== li.dataset.id);
  save();
  li.classList.add('removing');
  update(true);
  setTimeout(() => li.remove(), 250);
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });
list.addEventListener('click', e => {
  const li = e.target.closest('.task');
  if (li) removeTask(li);
});
list.addEventListener('keydown', e => {
  const li = e.target.closest('.task');
  if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); removeTask(li); }
});

load();
tasks.forEach(t => list.append(buildItem(t)));
update(false);
