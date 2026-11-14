export function formatBeijingDate(date) {
  return new Date(date.getTime() + 8 * 3600_000).toISOString().slice(0, 19).replace('T', ' ');
}

export function parseDateTime(value, zone = 'beijing') {
  const match = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:\d{2})?$/i.exec(value.trim());
  if (!match) throw new Error('请使用 YYYY-MM-DD HH:mm:ss 或带时区的 ISO 8601 格式');
  const [, year, month, day, hour, minute, second = '0', fraction = '', offset] = match;
  const [y, mo, d, h, mi, s] = [year, month, day, hour, minute, second].map(Number);
  const ms = Number(fraction.padEnd(3, '0'));
  if (y < 1000 || mo < 1 || mo > 12 || d < 1 || d > new Date(Date.UTC(y, mo, 0)).getUTCDate() || h > 23 || mi > 59 || s > 59) {
    throw new Error('日期或时间超出有效范围，请检查年月日和时分秒');
  }
  if (!offset && zone === 'local') {
    const result = new Date(y, mo - 1, d, h, mi, s, ms);
    if (result.getHours() !== h || result.getDate() !== d || result.getMinutes() !== mi) throw new Error('该本地时间不存在，请检查夏令时切换');
    return result;
  }
  let offsetMinutes = zone === 'beijing' ? 480 : 0;
  if (offset) {
    offsetMinutes = 0;
    if (offset.toUpperCase() !== 'Z') {
      const oh = Number(offset.slice(1, 3));
      const om = Number(offset.slice(4, 6));
      if (oh > 23 || om > 59) throw new Error('时区偏移无效');
      offsetMinutes = (offset[0] === '-' ? -1 : 1) * (oh * 60 + om);
    }
  }
  return new Date(Date.UTC(y, mo - 1, d, h, mi, s, ms) - offsetMinutes * 60_000);
}
