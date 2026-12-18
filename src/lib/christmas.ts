/** 1 Dec–6 Jan, Europe/Belgrade. `?xmas=1` forces on, `?xmas=0` forces off. */
export function christmasActive(params: { get(name: string): string | null }): boolean {
  const flag = params.get('xmas');
  if (flag === '1') return true;
  if (flag === '0') return false;
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Belgrade',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(new Date());
  const month = Number(parts.find((p) => p.type === 'month')?.value);
  const day = Number(parts.find((p) => p.type === 'day')?.value);
  return month === 12 || (month === 1 && day <= 6);
}
