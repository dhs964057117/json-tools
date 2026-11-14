const fields = [
  { name: '分', min: 0, max: 59 },
  { name: '时', min: 0, max: 23 },
  { name: '日', min: 1, max: 31 },
  { name: '月', min: 1, max: 12 },
  { name: '周', min: 0, max: 7 },
];

export function explainCron(expression) {
  const parts = expression.trim().split(/\s+/);
  if (parts.length !== 5) return '格式错误：仅支持 Linux Crontab 五字段（分 时 日 月 周）';
  for (let i = 0; i < parts.length; i++) {
    const field = fields[i];
    for (const segment of parts[i].split(',')) {
      const match = /^(\*|\d+(?:-\d+)?)(?:\/(\d+))?$/.exec(segment);
      if (!match) return `${field.name}字段格式错误：仅支持数字、*、逗号、范围和步长`;
      const [, range, step] = match;
      if (step && (Number(step) < 1 || Number(step) > field.max - field.min + 1)) return `${field.name}字段步长超出范围`;
      if (range !== '*') {
        const values = range.split('-').map(Number);
        if (values.some(v => v < field.min || v > field.max) || (values.length === 2 && values[0] > values[1])) return `${field.name}字段超出范围（${field.min}–${field.max}）`;
      }
    }
  }
  const [m, h, dom, mon, dow] = parts;
  const fixedTime = /^\d+$/.test(m) && /^\d+$/.test(h);
  if (dom === '*' && mon === '*' && dow === '*') {
    if (m === '*' && h === '*') return '每分钟执行一次（使用调度器时区）';
    if (/^\d+$/.test(m) && h === '*') return `每小时第 ${Number(m)} 分钟执行（使用调度器时区）`;
    if (fixedTime) return `每天 ${h.padStart(2, '0')}:${m.padStart(2, '0')} 执行（使用调度器时区）`;
  }
  if (fixedTime && dom === '*' && mon === '*' && dow === '1-5') return `每周一至周五 ${h.padStart(2, '0')}:${m.padStart(2, '0')} 执行（使用调度器时区）`;
  if (fixedTime && dom === '1' && mon === '*' && dow === '*') return `每月 1 日 ${h.padStart(2, '0')}:${m.padStart(2, '0')} 执行（使用调度器时区）`;
  const rules = parts.map((part, i) => `${fields[i].name}：${part === '*' ? '任意' : part}`).join('；');
  const dayRule = dom !== '*' && dow !== '*' ? '；日与周任一匹配（传统 Linux cron）' : '';
  return `五字段语法有效。${rules}${dayRule}。请核对实际日期与调度器时区。`;
}
