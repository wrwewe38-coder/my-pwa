import { TASKS } from './config.js';
import { clock, dayKey, statusOf, updateDay, proofAccepted } from './rules.js';

import { recognizeFile, CardError } from './recognize.js';

const CSS = `
.task-heading, .task-line { display:flex; align-items:center; justify-content:space-between; gap:10px; }
.task-heading { margin:6px 2px 14px; }
.task-heading h2 { font-size:22px; }
.task-heading span { font-size:14px; color:var(--text-secondary); }
.task-card { padding:16px; margin-bottom:12px; border-radius:16px; }
.task-card h3 { font-size:17px; }
.task-line + .task-line { margin-top:14px; padding-top:12px; border-top:1px solid var(--separator); }
.task-detail { font-size:14px; margin-top:5px; line-height:1.5; }
.task-time { font-size:13px; margin-top:4px; color:var(--text-secondary); font-variant-numeric:tabular-nums; }
.task-action { font-size:15px; width:auto; min-width:80px; padding:12px; flex:none; }
.task-status { font-size:14px; color:var(--text-secondary); white-space:nowrap; }
.task-status.done { color:#168243; }
:root[data-theme="dark"] .task-status.done { color:var(--green); }
.task-history { width:100%; border-collapse:collapse; table-layout:fixed; text-align:center; font-size:14px; }
.task-history th, .task-history td { padding:13px 2px; }
.task-history th { font-size:13px; color:var(--text-secondary); font-weight:500; }
.task-history tr + tr, .task-history tbody { border-top:1px solid var(--separator); }
.task-history time { display:block; margin-top:4px; font-size:11px; color:var(--text-secondary); }
#task-more { width:100%; justify-content:center; padding:12px; border-top:1px solid var(--separator); }
#task-more[hidden] { display:none; }
.proof-panel { margin-top:14px; border-top:1px solid var(--separator); padding-top:14px; }
.proof-pick { display:flex; align-items:center; justify-content:center; gap:7px; background:rgba(0,122,255,.10);
  color:var(--accent); border:none; border-radius:12px; width:100%; min-height:44px; font:inherit; font-weight:600; }
.proof-pick svg { width:20px; height:20px; stroke:currentColor; fill:none; stroke-width:1.75; stroke-linejoin:round; }
.proof-message { margin-top:9px; font-size:14px; line-height:1.5; overflow-wrap:anywhere; }
.proof-pass { color:#168243; }
:root[data-theme="dark"] .proof-pass { color:var(--green); }
.proof-meta { margin-top:6px; font-size:12px; color:var(--text-secondary); line-height:1.5; }
#tasks-view button:disabled { cursor:default; }
`;

const PREFIX = 'daily_tasks_v1:';
const labels = { ready: '待完成', waiting: '未开始', done: '已完成', failed: '任务失败' };
let view, firstDay, timer, lastRender;
let historyLimit = 7;

let proofState = null;
const wordTask = TASKS.find(task => task.id === 'words');

function proofPanel(task, day) {
  const { proof, loading, error } = proofState || {};
  const passed = proofAccepted(task, proof, day);
  let message = `请添加今天的「不背单词」分享图，今日已学需达到 ${task.minimumWords} 词。`;
  if (loading) message = '正在本机识别日期和单词数…';
  else if (error) message = error;
  else if (proof) {
    const line = `${proof.date} · 今日已学 ${proof.count} 词`;
    if (proof.date !== day) message = line + '。请使用今天的分享图。';
    else if (!passed) message = line + `，还差 ${task.minimumWords - proof.count} 词。`;
    else message = line + '，已达标。请点击完成。';
  }
  return `<div class="proof-panel">
    <button type="button" class="proof-pick" ${loading ? 'disabled' : ''}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/>
        <circle cx="9" cy="9" r="2"/><path d="M3 17l5-5 4 4 4-5 5 5"/></svg>
      ${loading ? '识别中…' : proofState ? '重新选择分享图' : '添加不背单词分享图'}
    </button>
    <div class="proof-message ${passed ? 'proof-pass' : ''}" role="status">${message}</div>
    <div class="proof-meta">仅核对已学总数。图片不上传、不保存。</div>
  </div>`;
}

async function verifyImage(input) {
  const file = input.files[0];
  input.value = '';
  if (!file) return;
  const now = new Date();
  const day = dayKey(now);
  if (input.dataset.day !== day || statusOf(wordTask, null, clock(now)) !== 'ready') {
    refresh();
    return;
  }
  const request = { day, loading: true };
  proofState = request;
  refresh();
  try {
    const proof = await recognizeFile(file);
    if (proofState === request) proofState = { day, proof };
  } catch (error) {
    // 不向页面插入浏览器或文件提供的错误内容。
    const reason = error instanceof CardError ? error.message : '未能识别图片，请选择清晰的分享原图。';
    if (proofState === request) proofState = { day, error: reason };
  }
  refresh();
}

function load(day) {
  return JSON.parse(localStorage.getItem(PREFIX + day) || '{}');
}

function renderTask(task, record, day, time) {
  const status = statusOf(task, record, time);
  const times = record?.times || [];
  const step = task.steps[times.length];
  const finished = status === 'done' || status === 'failed';
  const summary = document.getElementById('home-task-' + task.id);
  summary.textContent = times.length && !finished ? '待再次打卡' : labels[status];
  summary.className = 'task-status ' + status;

  const windowText = !step || finished ? '' : step.start === '00:00'
    ? `${step.end} 前完成` : `${step.start} – ${step.end}`;
  const extra = times.length && !finished;
  const enabled = status === 'ready' && proofAccepted(task, proofState?.proof, day);
  const action = finished
    ? `<span class="task-status ${status}">${labels[status]}</span>`
    : `<button class="ios-btn task-action ${enabled ? '' : 'secondary'}"
        data-day="${day}" data-task="${task.id}" data-step="${times.length}"
        ${enabled ? '' : 'disabled'}>${step.action}</button>`;
  return `<article class="ios-card task-card">
    <div class="task-line">
      <div><h3>${task.name}</h3>
        ${status === 'failed' ? '' : `<div class="task-detail">${task.description}</div>`}
        ${times.length && status !== 'failed' ? `<div class="task-time">${times.join(' · ')} 已打卡${record.count ? ` · 已学 ${record.count} 词` : ''}</div>` : ''}
        ${!extra && windowText ? `<div class="task-time">${windowText}</div>` : ''}
      </div>
      ${extra ? '' : action}
    </div>
    ${task.id === 'words' && !finished ? proofPanel(task, day) : ''}
    ${extra ? `<div class="task-line">
      <div><strong>${step.description}</strong><div class="task-time">${windowText}</div></div>
      ${action}
    </div>` : ''}
  </article>`;
}

function renderHistory(now, todayRecords) {
  const cursor = new Date(now);
  cursor.setHours(12, 0, 0, 0);
  const rows = [];
  while (dayKey(cursor) >= firstDay && rows.length < historyLimit) {
    const date = dayKey(cursor);
    const today = !rows.length;
    const records = today ? todayRecords : load(date);
    const cells = TASKS.map(task => {
      const record = records[task.id];
      const status = statusOf(task, record, today ? clock(now) : '24:00');
      const times = record?.times || [];
      const label = times.length && !record.result && today ? '待再次打卡' : labels[status];
      return `<td class="task-status ${status}">${label}${times.length ? `<time>${times.join(' · ')}${record.count ? ` · ${record.count} 词` : ''}</time>` : ''}</td>`;
    });
    rows.push(`<tr><td>${today ? '今天' : date.replaceAll('-', '/')}</td>${cells.join('')}</tr>`);
    cursor.setDate(cursor.getDate() - 1);
  }
  view.querySelector('tbody').innerHTML = rows.join('');
  view.querySelector('#task-more').hidden = dayKey(cursor) < firstDay;
}

function refresh(click) {
  clearTimeout(timer);
  const now = new Date();
  const day = dayKey(now);
  const time = clock(now);
  timer = setTimeout(() => refresh(), 60000 - now.getSeconds() * 1000 - now.getMilliseconds());
  const error = view.querySelector('#task-error');
  error.hidden = true;
  try {
    firstDay = localStorage.getItem(PREFIX + 'start');
    if (!firstDay || firstDay > day) {
      firstDay = day;
      localStorage.setItem(PREFIX + 'start', day);
    }
    const records = load(day);
    // 在点击瞬间重新判断日期和当前步骤，防止后台恢复时旧按钮越过截止时间。
    if (proofState?.day !== day) proofState = null;
    const currentClick = click?.day === day ? { ...click, proof: proofState?.proof } : null;
    let next = updateDay(TASKS, records, time, currentClick, day);
    if (JSON.stringify(next) !== JSON.stringify(records)) {
      try {
        localStorage.setItem(PREFIX + day, JSON.stringify(next));
      } catch {
        // 即使存储已满，也要关闭超时的按钮，且不能把未保存的点击显示为成功。
        next = updateDay(TASKS, records, time);
        error.hidden = false;
      }
    }
    if (next.words?.result) proofState = null;
    const cards = TASKS.map(task => renderTask(task, next[task.id], day, time)).join('');
    const list = view.querySelector('#task-list');
    if (cards !== lastRender) {
      list.innerHTML = cards;
      lastRender = cards;
    }
    view.querySelector('h2').textContent = `${now.getMonth() + 1}月${now.getDate()}日`;
    const count = TASKS.filter(task => next[task.id]?.result === 'done').length;
    view.querySelector('#task-count').textContent = `已完成 ${count} / ${TASKS.length}`;
    renderHistory(now, next);
  } catch {
    error.hidden = false;
  }
}

export default {
  id: 'tasks',
  name: '任务清单',
  shortName: '任务清单',
  init(app) {
    app.mountStyle('tasks', CSS);
    document.getElementById('home-tasks').innerHTML = TASKS.map(task =>
      `<div class="ios-cell clickable" data-open-tool="tasks">
        <span>${task.name}</span><span id="home-task-${task.id}"></span>
      </div>`).join('');
    view = app.mountView(`
      <div id="tasks-view" class="sub-view" aria-hidden="true">
        <header class="ios-header">
          <div class="header-left"><button class="nav-text-btn">‹ 返回</button></div>
          <h1>任务清单</h1>
        </header>
        <div class="sub-content">
          <div class="task-heading"><h2></h2><span id="task-count"></span></div>
          <p id="task-error" hidden>无法读写任务记录，请检查设备存储空间后重试。</p>
          <input id="proof-file" type="file" accept="image/jpeg,image/png,image/webp" hidden />
          <div id="task-list"></div>
          <div class="section-title" style="margin-top:24px">每日记录</div>
          <div class="ios-card">
            <table class="task-history" aria-label="每日任务完成情况">
              <thead><tr><th>日期</th>${TASKS.map(t => `<th>${t.name}</th>`).join('')}</tr></thead>
              <tbody></tbody>
            </table>
            <button class="nav-text-btn" id="task-more">查看更早记录</button>
          </div>
        </div>
      </div>`);
    const close = () => {
      view.classList.remove('open');
      view.setAttribute('aria-hidden', 'true');
    };
    view.querySelector('.header-left button').onclick = close;
    app.bindSwipe(view, close);
    const fileInput = view.querySelector('#proof-file');
    fileInput.onchange = () => verifyImage(fileInput);
    view.querySelector('#task-list').onclick = e => {
      if (e.target.closest('.proof-pick')) {
        fileInput.dataset.day = dayKey(new Date());
        fileInput.click();
        return;
      }
      const button = e.target.closest('[data-task]');
      if (!button || button.disabled) return;
      const { task, step, day } = button.dataset;
      refresh({ id: task, step: Number(step), day });
    };
    view.querySelector('#task-more').onclick = () => { historyLimit += 30; refresh(); };
    for (const event of ['focus', 'pageshow', 'storage']) {
      window.addEventListener(event, () => refresh());
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
    refresh();
  },
  open() {
    refresh();
    view.classList.add('open');
    view.setAttribute('aria-hidden', 'false');
  }
};
