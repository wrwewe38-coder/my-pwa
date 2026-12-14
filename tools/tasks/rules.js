const pad = n => String(n).padStart(2, '0');

export function dayKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function clock(date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// 每个日期只保存打卡时间和最终结果。未打开应用的日期按缺席处理。
export function statusOf(task, record, time) {
  if (record?.result) return record.result;
  const step = task.steps[record?.times.length || 0];
  if (!step) return 'done';
  if (time >= step.end) return 'failed';
  return time < step.start ? 'waiting' : 'ready';
}

export function updateDay(tasks, records, time, click) {
  const next = { ...records };
  for (const task of tasks) {
    const record = records[task.id];
    if (record?.result) continue;
    const times = [...(record?.times || [])];
    const status = statusOf(task, record, time);
    if (status === 'ready' && click?.id === task.id && click.step === times.length) {
      times.push(time);
    } else if (status !== 'failed' && status !== 'done') {
      continue;
    }
    const result = statusOf(task, { times }, time);
    next[task.id] = { times, result: ['done', 'failed'].includes(result) ? result : null };
  }
  return next;
}
