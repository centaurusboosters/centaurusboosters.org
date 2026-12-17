// Set this once to the agreed Colorado kickoff date (YYYY-MM-DD).
export const campaignStart = null;

const denverDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function getUnlockedDays(start, now, total) {
  const parts = Object.fromEntries(denverDate.formatToParts(now).map(({ type, value }) => [type, value]));
  const today = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
  const kickoff = Date.parse(start + 'T00:00:00Z');
  return Math.min(total, Math.max(0, (today - kickoff) / 86_400_000 + 1));
}
