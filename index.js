const CSS = `
.alert-banner { background: var(--red-bg); border: 1px solid rgba(255, 59, 48, 0.35); color: var(--red); border-radius: 12px; padding: 11px 14px; font-size: 13px; font-weight: 600; margin-bottom: 12px; display: flex; align-items: center; gap: 8px; line-height: 1.4; }
.stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
.stat-box { background: var(--bg-card); border-radius: 12px; padding: 12px 10px; text-align: center; }
.stat-label { font-size: 12px; color: var(--text-secondary); margin-bottom: 4px; }
.stat-num { font-size: 17px; font-weight: 700; margin-bottom: 4px; }
.stat-num.over { color: var(--red); }
.stat-sub { font-size: 11px; color: var(--text-secondary); }
.progress-track { height: 4px; background: var(--bg-subtle); border-radius: 2px; overflow: hidden; margin-top: 6px; }
.progress-fill { height: 100%; background: var(--accent); border-radius: 2px; transition: width 0.25s ease; }
.progress-fill.over { background: var(--red); }
.expense-form-card { background: var(--bg-card); border-radius: 14px; padding: 16px; margin-bottom: 16px; }
.amount-input-wrap { display: flex; align-items: center; border-bottom: 1px solid var(--separator); padding-bottom: 8px; margin-bottom: 14px; }
.currency-symbol { font-size: 26px; font-weight: 700; color: var(--text-primary); margin-right: 8px; }
.amount-input { flex: 1; border: none; background: transparent; font-size: 30px; font-weight: 700; color: var(--text-primary); outline: none; width: 100%; user-select: text; -webkit-user-select: text; }
.cat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 12px; }
.cat-chip { border: 1px solid transparent; background: var(--bg-subtle); color: var(--text-primary); border-radius: 10px; padding: 8px 4px; font-size: 12px; font-weight: 500; text-align: center; cursor: pointer; }
.cat-chip.active { background: rgba(0, 122, 255, 0.14); border-color: var(--accent); color: var(--accent); font-weight: 600; }
.cat-stats-card { background: var(--bg-card); border-radius: 14px; padding: 14px 16px; margin-bottom: 12px; }
.cat-stats-header { display: flex; justify-content: space-between; align-items: center; font-size: 13px; font-weight: 600; margin-bottom: 10px; }
.stacked-bar { display: flex; height: 10px; border-radius: 5px; overflow: hidden; background: var(--bg-subtle); gap: 1.5px; margin-bottom: 14px; }
.stacked-seg { height: 100%; min-width: 3px; transition: width 0.25s ease; }
.cat-stat-row { margin-bottom: 10px; }
.cat-stat-row:last-child { margin-bottom: 0; }
.cat-stat-top { display: flex; justify-content: space-between; align-items: center; font-size: 13px; margin-bottom: 5px; }
.cat-stat-name { display: flex; align-items: center; gap: 6px; font-weight: 500; }
.cat-dot { width: 8px; height: 8px; border-radius: 4px; flex-shrink: 0; }
.cat-stat-nums { display: flex; align-items: center; gap: 8px; }
.cat-stat-pct { font-size: 12px; color: var(--text-secondary); }
.cat-stat-amt { font-weight: 600; min-width: 62px; text-align: right; }
.cat-mini-track { height: 4px; border-radius: 2px; background: var(--bg-subtle); overflow: hidden; }
.cat-mini-fill { height: 100%; border-radius: 2px; }
.record-item { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; background: var(--bg-card); border-radius: 12px; margin-bottom: 8px; }
.record-item.clickable { cursor: pointer; }
.record-item.clickable:active { opacity: 0.72; }
.record-left { min-width:0; overflow-wrap:anywhere; display: flex; flex-direction: column; gap: 3px; }
.record-title { font-size: 15px; font-weight: 600; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.record-cat-tag { font-size: 11px; padding: 2px 6px; border-radius: 6px; background: var(--bg-subtle); color: var(--text-secondary); font-weight: 600; }
.over-tag { font-size: 11px; padding: 2px 6px; border-radius: 6px; background: var(--red-bg); color: var(--red); font-weight: 600; }
.record-time { font-size: 12px; color: var(--text-secondary); }
.record-right { flex:none; margin-left:6px; display: flex; align-items: center; gap: 8px; }
.record-amount { font-size: 16px; font-weight: 700; color: var(--text-primary); }
.record-amount.over { color: var(--red); }
#expense-view .note-input { font-size:16px; min-width:0; max-width:100%; min-height:44px; }
#expense-view .note-input:disabled { display:none; }
#exp-mode { margin-bottom:16px; }
#exp-mode button { font-size:15px; padding:9px 4px; }
.exp-hint { color:var(--text-secondary); font-size:13px; margin-bottom:10px; }
.exp-label { font-size:14px; display:block; font-weight:600; margin-bottom:7px; }
.exp-list-header { display:flex; justify-content:space-between; align-items:center; margin:0 2px 10px; }
.exp-list-header button { padding:8px 12px; }
#expense-query-view .record-item { background:var(--bg-primary); }
.drill-bar { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; padding: 4px 2px; }
.drill-back-btn { background: var(--bg-subtle); color: var(--accent); border: none; border-radius: 14px; padding: 5px 12px; font-size: 13px; font-weight: 600; cursor: pointer; }
.drill-title { font-size: 13px; font-weight: 600; color: var(--text-secondary); }
.query-date-input { width: 100%; padding: 11px 12px; border-radius: 10px; border: 1px solid var(--separator); background: var(--bg-primary); color: var(--text-primary); font-size: 15px; font-family: inherit; outline: none; margin-bottom: 12px; }
.query-summary-card { background: var(--bg-card); border-radius: 14px; padding: 14px 16px; margin-bottom: 14px; }
.query-stat-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
`;

const RECORDS_KEY = 'expense_records_v1';
const DAILY_LIMIT = 40;
const MONTHLY_LIMIT = 1200;
const CAT_COLORS = { '餐饮': '#FF9500', '零食饮品': '#FF2D55', '交通出行': '#007AFF', '日用购物': '#AF52DE', '娱乐休闲': '#5856D6', '学习办公': '#34C759', '医疗健康': '#FF3B30', '其他支出': '#8E8E93' };
const RANGE_LABELS = { day: '今日', month: '本月', year: '本年', all: '全部' };

let appRef, viewEl, queryViewEl;
const state = {
  records: [],
  selectedCat: '餐饮',
  filterRange: 'day',
  drillMonth: null,
  drillDay: null
};

function getLocalDateParts(ts) {
  const d = new Date(ts);
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0'), mm = String(d.getMinutes()).padStart(2, '0');
  return { yearStr: `${y}`, monthStr: `${y}-${m}`, dayStr: `${y}-${m}-${day}`, displayTime: `${y}-${m}-${day} ${hh}:${mm}`, hm: `${hh}:${mm}` };
}

function calcTotals() {
  const now = getLocalDateParts(Date.now());
  let daySum = 0, monthSum = 0, yearSum = 0;
  state.records.forEach(r => {
    const p = getLocalDateParts(r.ts);
    if (p.yearStr === now.yearStr) yearSum += r.amount;
    if (p.monthStr === now.monthStr) monthSum += r.amount;
    if (p.dayStr === now.dayStr) daySum += r.amount;
  });
  return { daySum, monthSum, yearSum };
}

function renderCategoryStats(filtered) {
  const container = viewEl.querySelector('#expense-cat-stats');
  if (filtered.length === 0) { container.innerHTML = ''; return; }
  const totals = {}; let grand = 0;
  filtered.forEach(r => { totals[r.category] = (totals[r.category] || 0) + r.amount; grand += r.amount; });
  const sorted = Object.entries(totals).map(([cat, sum]) => ({ cat, sum, pct: grand > 0 ? (sum / grand) * 100 : 0, color: CAT_COLORS[cat] || '#8E8E93' })).sort((a, b) => b.sum - a.sum);

  container.innerHTML = `
    <div class="cat-stats-card">
      <div class="cat-stats-header"><span>${RANGE_LABELS[state.filterRange]}分类占比</span><span style="color:var(--text-secondary);">共 ¥${grand.toFixed(2)}</span></div>
      <div class="stacked-bar">${sorted.map(i => `<div class="stacked-seg" style="width:${i.pct.toFixed(2)}%;background:${i.color};"></div>`).join('')}</div>
      ${sorted.map(i => `
        <div class="cat-stat-row">
          <div class="cat-stat-top">
            <div class="cat-stat-name"><span class="cat-dot" style="background:${i.color};"></span><span>${escapeText(i.cat)}</span></div>
            <div class="cat-stat-nums"><span class="cat-stat-pct">${i.pct.toFixed(1)}%</span><span class="cat-stat-amt">¥${i.sum.toFixed(2)}</span></div>
          </div>
          <div class="cat-mini-track"><div class="cat-mini-fill" style="width:${i.pct.toFixed(1)}%;background:${i.color};"></div></div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderItemizedList(records, showDate = true) {
  return records.map(r => {
    const p = getLocalDateParts(r.ts);
    const color = CAT_COLORS[r.category] || '#8E8E93';
    return `
      <div class="record-item">
        <div class="record-left">
          <div class="record-title"><span class="cat-dot" style="background:${color};"></span><span class="record-cat-tag">${escapeText(r.category)}</span><span>${escapeText(r.note || r.category)}</span></div>
          <div class="record-time">${showDate ? p.displayTime : p.hm}${r.backfill ? ' · 补记' : ''}</div>
        </div>
        <div class="record-right"><span class="record-amount">-¥${r.amount.toFixed(2)}</span></div>
      </div>
    `;
  }).join('');
}

function renderDailyGroups(records, listEl, backLabel = null, onBack = null, titleText = '') {
  const byDay = {};
  records.forEach(r => {
    const day = getLocalDateParts(r.ts).dayStr;
    if (!byDay[day]) byDay[day] = { day, sum: 0, count: 0 };
    byDay[day].sum += r.amount;
    byDay[day].count += 1;
  });
  const days = Object.values(byDay).sort((a, b) => b.day.localeCompare(a.day));

  let html = '';
  if (backLabel) {
    html += `<div class="drill-bar"><button class="drill-back-btn" id="btn-drill-back">‹ ${backLabel}</button><span class="drill-title">${titleText}</span></div>`;
  }
  if (days.length === 0) {
    listEl.innerHTML = html + `<div class="empty-state">该时间段内还没有消费记录</div>`;
  } else {
    html += days.map(d => {
      const over = d.sum > DAILY_LIMIT;
      return `
        <div class="record-item clickable" data-day="${d.day}">
          <div class="record-left">
            <div class="record-title">
              <span>${d.day}</span>
              ${over ? `<span class="over-tag">超 ¥${(d.sum - DAILY_LIMIT).toFixed(2)}</span>` : ''}
            </div>
            <div class="record-time">共 ${d.count} 笔消费</div>
          </div>
          <div class="record-right">
            <span class="record-amount ${over ? 'over' : ''}">-¥${d.sum.toFixed(2)}</span>
            <span style="color:var(--text-secondary);font-size:18px;opacity:0.5;">›</span>
          </div>
        </div>
      `;
    }).join('');
    listEl.innerHTML = html;
  }

  if (backLabel && onBack) {
    const backBtn = listEl.querySelector('#btn-drill-back');
    if (backBtn) backBtn.onclick = onBack;
  }
  listEl.querySelectorAll('[data-day]').forEach(el => {
    el.onclick = () => { state.drillDay = el.dataset.day; renderDashboard(); };
  });
}

function renderMonthlyGroups(records, listEl) {
  const byMonth = {};
  records.forEach(r => {
    const m = getLocalDateParts(r.ts).monthStr;
    if (!byMonth[m]) byMonth[m] = { month: m, sum: 0, count: 0 };
    byMonth[m].sum += r.amount;
    byMonth[m].count += 1;
  });
  const months = Object.values(byMonth).sort((a, b) => b.month.localeCompare(a.month));

  if (months.length === 0) {
    listEl.innerHTML = `<div class="empty-state">本年还没有消费记录</div>`;
    return;
  }

  listEl.innerHTML = months.map(m => {
    const over = m.sum > MONTHLY_LIMIT;
    const [yy, mm] = m.month.split('-');
    return `
      <div class="record-item clickable" data-month="${m.month}">
        <div class="record-left">
          <div class="record-title">
            <span>${yy}年${mm}月</span>
            ${over ? `<span class="over-tag">超 ¥${(m.sum - MONTHLY_LIMIT).toFixed(2)}</span>` : ''}
          </div>
          <div class="record-time">共 ${m.count} 笔消费</div>
        </div>
        <div class="record-right">
          <span class="record-amount ${over ? 'over' : ''}">-¥${m.sum.toFixed(2)}</span>
          <span style="color:var(--text-secondary);font-size:18px;opacity:0.5;">›</span>
        </div>
      </div>
    `;
  }).join('');

  listEl.querySelectorAll('[data-month]').forEach(el => {
    el.onclick = () => { state.drillMonth = el.dataset.month; state.drillDay = null; renderDashboard(); };
  });
}

function renderDashboard() {
  const { daySum, monthSum, yearSum } = calcTotals();
  const dayOver = daySum > DAILY_LIMIT, monthOver = monthSum > MONTHLY_LIMIT;

  appRef.updateToolBadge('expense', `今日 ¥${daySum.toFixed(1)}`);
  const hDay = document.getElementById('home-today-spend');
  const hMonth = document.getElementById('home-month-spend');
  if (hDay) { hDay.textContent = `¥${daySum.toFixed(2)}${dayOver ? ' (超支)' : ''}`; hDay.style.color = dayOver ? 'var(--red)' : 'var(--text-secondary)'; }
  if (hMonth) { hMonth.textContent = `¥${monthSum.toFixed(2)}${monthOver ? ' (超支)' : ''}`; hMonth.style.color = monthOver ? 'var(--red)' : 'var(--text-secondary)'; }

  let alertHtml = '';
  if (dayOver) alertHtml += `<div class="alert-banner">⚠️ 今日消费预警：已花费 ¥${daySum.toFixed(2)}，超出每日 ¥${DAILY_LIMIT} 限额（超支 ¥${(daySum - DAILY_LIMIT).toFixed(2)}）</div>`;
  if (monthOver) alertHtml += `<div class="alert-banner">🚨 本月消费预警：已花费 ¥${monthSum.toFixed(2)}，超出每月 ¥${MONTHLY_LIMIT} 限额（超支 ¥${(monthSum - MONTHLY_LIMIT).toFixed(2)}）</div>`;
  viewEl.querySelector('#expense-alerts').innerHTML = alertHtml;

  const dayPct = Math.min(100, (daySum / DAILY_LIMIT) * 100);
  const monthPct = Math.min(100, (monthSum / MONTHLY_LIMIT) * 100);
  viewEl.querySelector('#expense-stats').innerHTML = `
    <div class="stat-box"><div class="stat-label">今日消费</div><div class="stat-num ${dayOver ? 'over' : ''}">¥${daySum.toFixed(2)}</div><div class="stat-sub">限额 ¥${DAILY_LIMIT}</div><div class="progress-track"><div class="progress-fill ${dayOver ? 'over' : ''}" style="width:${dayPct}%"></div></div></div>
    <div class="stat-box"><div class="stat-label">本月消费</div><div class="stat-num ${monthOver ? 'over' : ''}">¥${monthSum.toFixed(2)}</div><div class="stat-sub">限额 ¥${MONTHLY_LIMIT}</div><div class="progress-track"><div class="progress-fill ${monthOver ? 'over' : ''}" style="width:${monthPct}%"></div></div></div>
    <div class="stat-box"><div class="stat-label">本年消费</div><div class="stat-num">¥${yearSum.toFixed(2)}</div><div class="stat-sub">${new Date().getFullYear()} 年</div></div>
  `;

  const now = getLocalDateParts(Date.now());
  const filtered = state.records.filter(r => {
    const p = getLocalDateParts(r.ts);
    if (state.filterRange === 'day') return p.dayStr === now.dayStr;
    if (state.filterRange === 'month') return p.monthStr === now.monthStr;
    if (state.filterRange === 'year') return p.yearStr === now.yearStr;
    return true;
  });

  // 分类占比保持与当前选中的时间段一致
  renderCategoryStats(filtered);

  const listEl = viewEl.querySelector('#expense-list');

  // 1. 今日 & 全部：直接显示明细
  if (state.filterRange === 'day' || state.filterRange === 'all') {
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state">当前时间范围内还没有消费记录</div>`;
    } else {
      listEl.innerHTML = renderItemizedList(filtered, true);
    }
    return;
  }

  // 2. 本月：按天汇总 -> 点击某天看明细
  if (state.filterRange === 'month') {
    if (state.drillDay) {
      const dayRecords = filtered.filter(r => getLocalDateParts(r.ts).dayStr === state.drillDay);
      const sum = dayRecords.reduce((s, r) => s + r.amount, 0);
      listEl.innerHTML = `
        <div class="drill-bar">
          <button class="drill-back-btn" id="btn-drill-back">‹ 返回本月每天</button>
          <span class="drill-title">${state.drillDay} · 共 ¥${sum.toFixed(2)}</span>
        </div>
        ${dayRecords.length ? renderItemizedList(dayRecords, false) : '<div class="empty-state">当天已无消费记录</div>'}
      `;
      listEl.querySelector('#btn-drill-back').onclick = () => { state.drillDay = null; renderDashboard(); };
    } else {
      renderDailyGroups(filtered, listEl);
    }
    return;
  }

  // 3. 本年：按月汇总 -> 点击某月看每天 -> 点击某天看明细
  if (state.filterRange === 'year') {
    if (state.drillMonth && state.drillDay) {
      const dayRecords = filtered.filter(r => getLocalDateParts(r.ts).dayStr === state.drillDay);
      const sum = dayRecords.reduce((s, r) => s + r.amount, 0);
      listEl.innerHTML = `
        <div class="drill-bar">
          <button class="drill-back-btn" id="btn-drill-back">‹ 返回 ${state.drillMonth}</button>
          <span class="drill-title">${state.drillDay} · 共 ¥${sum.toFixed(2)}</span>
        </div>
        ${dayRecords.length ? renderItemizedList(dayRecords, false) : '<div class="empty-state">当天已无消费记录</div>'}
      `;
      listEl.querySelector('#btn-drill-back').onclick = () => { state.drillDay = null; renderDashboard(); };
    } else if (state.drillMonth) {
      const monthRecords = filtered.filter(r => getLocalDateParts(r.ts).monthStr === state.drillMonth);
      const sum = monthRecords.reduce((s, r) => s + r.amount, 0);
      renderDailyGroups(monthRecords, listEl, '返回本年各月', () => { state.drillMonth = null; renderDashboard(); }, `${state.drillMonth} · 共 ¥${sum.toFixed(2)}`);
    } else {
      renderMonthlyGroups(filtered, listEl);
    }
  }
}

/* ================= 查询页面逻辑 ================= */
function renderQueryDateResult(dateStr) {
  const box = queryViewEl.querySelector('#query-date-result');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) { box.innerHTML = ''; return; }
  const recs = state.records.filter(r => getLocalDateParts(r.ts).dayStr === dateStr);
  const sum = recs.reduce((s, r) => s + r.amount, 0);
  const over = sum > DAILY_LIMIT;

  if (recs.length === 0) {
    box.innerHTML = `<div class="empty-state" style="padding:18px 0;">${dateStr} 当天没有消费记录</div>`;
    return;
  }

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;padding:0 2px;">
      <span style="font-size:14px;font-weight:600;">${dateStr} 共 ${recs.length} 笔</span>
      <span style="font-size:15px;font-weight:700;color:${over ? 'var(--red)' : 'var(--text-primary)'};">
        ¥${sum.toFixed(2)} ${over ? `(超额 ¥${(sum - DAILY_LIMIT).toFixed(2)})` : '(未超额)'}
      </span>
    </div>
    ${renderItemizedList(recs, false)}
  `;
}

function renderQueryPage() {
  const dateInput = queryViewEl.querySelector('#exp-query-date');
  if (!dateInput.value) dateInput.value = getLocalDateParts(Date.now()).dayStr;
  renderQueryDateResult(dateInput.value);

  // 汇总所有历史天、月
  const byDay = {}, byMonth = {};
  state.records.forEach(r => {
    const p = getLocalDateParts(r.ts);
    byDay[p.dayStr] = (byDay[p.dayStr] || 0) + r.amount;
    byMonth[p.monthStr] = (byMonth[p.monthStr] || 0) + r.amount;
  });

  const overDays = Object.entries(byDay)
    .filter(([, sum]) => sum > DAILY_LIMIT)
    .sort((a, b) => b[0].localeCompare(a[0]));

  const overMonths = Object.entries(byMonth)
    .filter(([, sum]) => sum > MONTHLY_LIMIT)
    .sort((a, b) => b[0].localeCompare(a[0]));

  // 渲染超额天数
  queryViewEl.querySelector('#query-over-days-title').textContent = `超额消费天数（> ¥${DAILY_LIMIT}）· 共 ${overDays.length} 天`;
  const daysBox = queryViewEl.querySelector('#query-over-days-list');
  if (overDays.length === 0) {
    daysBox.innerHTML = `<div class="empty-state" style="padding:20px;">太棒了，还没有单日超额消费记录</div>`;
  } else {
    daysBox.innerHTML = overDays.map(([day, sum]) => `
      <div class="record-item clickable" data-pick-day="${day}">
        <div class="record-left">
          <div class="record-title"><span>${day}</span><span class="over-tag">超额 ¥${(sum - DAILY_LIMIT).toFixed(2)}</span></div>
          <div class="record-time">点击查看当天消费明细</div>
        </div>
        <div class="record-right"><span class="record-amount over">¥${sum.toFixed(2)}</span></div>
      </div>
    `).join('');
    daysBox.querySelectorAll('[data-pick-day]').forEach(el => {
      el.onclick = () => {
        dateInput.value = el.dataset.pickDay;
        renderQueryDateResult(el.dataset.pickDay);
        queryViewEl.querySelector('.sub-content').scrollTo({ top: 0, behavior: 'smooth' });
      };
    });
  }

  // 渲染超额月份
  queryViewEl.querySelector('#query-over-months-title').textContent = `超额消费月份（> ¥${MONTHLY_LIMIT}）· 共 ${overMonths.length} 个月`;
  const monthsBox = queryViewEl.querySelector('#query-over-months-list');
  if (overMonths.length === 0) {
    monthsBox.innerHTML = `<div class="empty-state" style="padding:20px;">太棒了，还没有单月超额消费记录</div>`;
  } else {
    monthsBox.innerHTML = overMonths.map(([month, sum]) => {
      const [yy, mm] = month.split('-');
      return `
        <div class="record-item">
          <div class="record-left">
            <div class="record-title"><span>${yy}年${mm}月</span><span class="over-tag">超额 ¥${(sum - MONTHLY_LIMIT).toFixed(2)}</span></div>
            <div class="record-time">月度限额 ¥${MONTHLY_LIMIT}</div>
          </div>
          <div class="record-right"><span class="record-amount over">¥${sum.toFixed(2)}</span></div>
        </div>
      `;
    }).join('');
  }
}

function escapeText(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function readRecords() {
  return JSON.parse(localStorage.getItem(RECORDS_KEY) || '[]').sort((a, b) => b.ts - a.ts);
}

let midnightTimer, validateEntry;
function refreshLedger() {
  clearTimeout(midnightTimer);
  const now = new Date();
  const midnight = new Date(now).setHours(24, 0, 0, 0);
  midnightTimer = setTimeout(refreshLedger, midnight - now.getTime());
  state.records = readRecords();
  updateMaxTime();
  validateEntry();
  renderDashboard();
  if (queryViewEl.classList.contains('open')) renderQueryPage();
}

function updateMaxTime() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  viewEl.querySelector('#exp-time').max = getLocalDateParts(yesterday).dayStr + 'T23:59';
}

function csvField(value) {
  const text = String(value || '');
  // 让表格软件将用户输入的公式前缀当作普通文本。
  const safe = /^[\s\u0000-\u001f]*[=+\-@]/.test(text) ? "'" + text : text;
  return '"' + safe.replaceAll('"', '""') + '"';
}

async function exportLedger() {
  const records = readRecords();
  if (!records.length) { appRef.toast('暂无可导出的账单'); return; }
  const rows = records.map(r => {
    const date = getLocalDateParts(r.ts);
    return [`${date.dayStr} ${date.hm}`, r.amount.toFixed(2), csvField(r.category),
      csvField(r.note), r.backfill ? '补记' : '日常'].join(',');
  });
  rows.unshift('消费时间,金额（元）,分类,消费用途,记账方式');
  const filename = `账本-${getLocalDateParts(Date.now()).dayStr}.csv`;
  const file = new File(['\uFEFF' + rows.join('\r\n')], filename, { type: 'text/csv;charset=utf-8' });
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: '导出账本' });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}

function bindEntryForm() {
  const amountInput = viewEl.querySelector('#exp-amount');
  const noteInput = viewEl.querySelector('#exp-note');
  const timeInput = viewEl.querySelector('#exp-time');
  const submit = viewEl.querySelector('#btn-add-expense');
  const modes = viewEl.querySelectorAll('#exp-mode button');
  let backfill = false;
  let saving = false;

  function validate() {
    const amount = Number(amountInput.value);
    const cents = Math.round(amount * 100);
    const validAmount = amount > 0 && Number.isSafeInteger(cents) && cents > 0 &&
      Math.abs(amount * 100 - cents) < 0.000001 && !amountInput.validity.badInput;
    const note = noteInput.value.trim();
    const now = new Date();
    const localTime = timeInput.value.replace(' ', 'T');
    const ts = backfill ? new Date(localTime).getTime() : now.getTime();
    const validTime = !backfill || (timeInput.validity.valid && ts < now.setHours(0, 0, 0, 0)
      && getLocalDateParts(ts).displayTime.replace(' ', 'T') === localTime);
    submit.disabled = saving || !validAmount || !note || !validTime;
    if (!submit.disabled) return { id: Date.now(), ts, amount: cents / 100, category: state.selectedCat, note, backfill };
  }

  for (const input of [amountInput, noteInput, timeInput]) {
    input.addEventListener('input', validate);
    input.addEventListener('change', validate);
  }
  for (const mode of modes) mode.onclick = () => {
    backfill = mode.dataset.mode === 'past';
    for (const button of modes) {
      button.classList.toggle('active', button === mode);
      button.setAttribute('aria-pressed', String(button === mode));
    }
    timeInput.disabled = !backfill;
    timeInput.required = backfill;
    viewEl.querySelector('#exp-time-wrap').hidden = !backfill;
    submit.textContent = backfill ? '确认补记' : '记一笔';
    updateMaxTime();
    validate();
  };
  submit.onclick = async () => {
    updateMaxTime();
    const record = validate();
    if (!record) return;
    saving = true;
    submit.disabled = true;
    const append = () => {
      const records = readRecords();
      records.push(record);
      localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
    };
    try {
      if (navigator.locks) await navigator.locks.request(RECORDS_KEY, append);
      else append();
    } catch {
      appRef.toast('保存失败，请检查存储空间', '', true);
      return;
    } finally {
      saving = false;
      validate();
    }
    amountInput.value = noteInput.value = timeInput.value = '';
    validate();
    state.records = readRecords();
    viewEl.querySelector(record.backfill ? '[data-range="all"]' : '[data-range="day"]').click();
    const amount = `-¥${record.amount.toFixed(2)}`;
    if (record.backfill) {
      appRef.toast(`已补记 ${getLocalDateParts(record.ts).dayStr}`, amount);
    } else {
      const { daySum, monthSum } = calcTotals();
      const over = daySum > DAILY_LIMIT || monthSum > MONTHLY_LIMIT;
      appRef.toast(`${over ? '超支预警' : record.note} · 今日 ¥${daySum.toFixed(2)}`, amount, over);
    }
  };
  return validate;
}

function close() {
  viewEl.classList.remove('open');
  viewEl.setAttribute('aria-hidden', 'true');
}

function openQuery() {
  queryViewEl.classList.add('open');
  queryViewEl.setAttribute('aria-hidden', 'false');
  renderQueryPage();
}

function closeQuery() {
  queryViewEl.classList.remove('open');
  queryViewEl.setAttribute('aria-hidden', 'true');
}

export default {
  id: 'expense',
  name: '日常记账本（每日 / 每月预警）',
  shortName: '记一笔',
  btnClass: 'green',
  init(app) {
    appRef = app;
    app.mountStyle('expense', CSS);
    viewEl = app.mountView(`
      <div id="expense-view" class="sub-view" aria-hidden="true">
        <header class="ios-header">
          <div class="header-left"><button class="nav-text-btn" id="close-expense-app"><span style="font-size:22px;line-height:1;">‹</span> 返回</button></div>
          <h1>日常记账本</h1>
          <div class="header-right"><button class="accent-pill" id="btn-open-exp-query">查询</button></div>
        </header>
        <div class="sub-content">
          <div id="expense-alerts"></div>
          <div class="stats-grid" id="expense-stats"></div>
          <div class="expense-form-card">
            <div class="segmented" id="exp-mode">
              <button class="seg-btn active" aria-pressed="true" data-mode="now">日常记账</button>
              <button class="seg-btn" aria-pressed="false" data-mode="past">补记消费</button>
            </div>
            <div class="amount-input-wrap"><span class="currency-symbol">¥</span><input type="number" inputmode="decimal" step="0.01" min="0.01" required aria-label="消费金额（元）" id="exp-amount" class="amount-input" placeholder="0.00" /></div>
            <div class="cat-grid" id="exp-categories">
              <button class="cat-chip active" data-cat="餐饮">🍜 餐饮</button>
              <button class="cat-chip" data-cat="零食饮品">🧋 饮品</button>
              <button class="cat-chip" data-cat="交通出行">🚇 交通</button>
              <button class="cat-chip" data-cat="日用购物">🛒 购物</button>
              <button class="cat-chip" data-cat="娱乐休闲">🎮 娱乐</button>
              <button class="cat-chip" data-cat="学习办公">📚 学习</button>
              <button class="cat-chip" data-cat="医疗健康">💊 医疗</button>
              <button class="cat-chip" data-cat="其他支出">📦 其他</button>
            </div>
            <label class="exp-label" for="exp-note">消费用途（必填）</label>
            <input type="text" id="exp-note" class="note-input" required placeholder="花在哪里？如食堂午饭、地铁票" />
            <div id="exp-time-wrap" hidden>
              <label class="exp-label" for="exp-time">消费时间（仅限今天 00:00 之前）</label>
              <input type="datetime-local" id="exp-time" class="note-input" placeholder="年-月-日 时:分" disabled />
            </div>
            <p class="exp-hint">保存后无法修改或删除，请核对后提交。</p>
            <button class="ios-btn" id="btn-add-expense" disabled>记一笔</button>
          </div>
          <div class="exp-list-header">
            <strong>消费明细</strong>
            <button class="accent-pill" id="exp-export">导出全部账单</button>
          </div>
          <div class="segmented" id="exp-filter">
            <button class="seg-btn active" data-range="day">今日</button>
            <button class="seg-btn" data-range="month">本月</button>
            <button class="seg-btn" data-range="year">本年</button>
            <button class="seg-btn" data-range="all">全部</button>
          </div>
          <div id="expense-cat-stats"></div>
          <div id="expense-list"></div>
        </div>
      </div>
    `);

    queryViewEl = app.mountView(`
      <div id="expense-query-view" class="sub-view" style="z-index: 210;" aria-hidden="true">
        <header class="ios-header">
          <div class="header-left"><button class="nav-text-btn" id="close-exp-query"><span style="font-size:22px;line-height:1;">‹</span> 返回</button></div>
          <h1>消费查询</h1>
        </header>
        <div class="sub-content">
          <div class="section-title">查询某天消费情况</div>
          <div class="query-summary-card">
            <input type="date" id="exp-query-date" class="query-date-input" />
            <div id="query-date-result"></div>
          </div>

          <div class="section-title" id="query-over-days-title">超额消费天数</div>
          <div id="query-over-days-list" style="margin-bottom: 18px;"></div>

          <div class="section-title" id="query-over-months-title">超额消费月份</div>
          <div id="query-over-months-list"></div>
        </div>
      </div>
    `);

    viewEl.querySelector('#close-expense-app').onclick = close;
    viewEl.querySelector('#btn-open-exp-query').onclick = openQuery;
    app.bindSwipe(viewEl, close);

    queryViewEl.querySelector('#close-exp-query').onclick = closeQuery;
    const queryDate = queryViewEl.querySelector('#exp-query-date');
    queryDate.oninput = queryDate.onchange = () => renderQueryDateResult(queryDate.value);
    app.bindSwipe(queryViewEl, closeQuery);

    viewEl.querySelector('#exp-categories').onclick = (e) => {
      const btn = e.target.closest('.cat-chip');
      if (!btn) return;
      viewEl.querySelectorAll('#exp-categories .cat-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedCat = btn.dataset.cat;
    };

    validateEntry = bindEntryForm();
    viewEl.querySelector('#exp-export').onclick = exportLedger;
    window.addEventListener('storage', event => { if (event.key === RECORDS_KEY) refreshLedger(); });
    window.addEventListener('pageshow', refreshLedger);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshLedger(); });

    viewEl.querySelector('#exp-filter').onclick = (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      viewEl.querySelectorAll('#exp-filter .seg-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.filterRange = btn.dataset.range;
      state.drillMonth = null;
      state.drillDay = null;
      renderDashboard();
    };

    refreshLedger();
  },
  open() {
    viewEl.classList.add('open');
    viewEl.setAttribute('aria-hidden', 'false');
    refreshLedger();
  }
};
