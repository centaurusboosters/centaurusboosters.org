import { notFound } from 'next/navigation';
import Calendar from './calendar';
import { days } from './stories';
import { campaignStart, getUnlockedDays } from './schedule';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: '12 Days of Christmas | Centaurus Warriors Booster Club',
  description: 'Twelve stories from the community behind Centaurus athletics.',
  robots: { index: false, follow: false },
};

// Keep the prototype unavailable on production even if it is merged by accident.
export default async function TwelveDaysPage({ searchParams }) {
  if (process.env.VERCEL_ENV === 'production') notFound();
  const { through, day } = await searchParams;
  const scheduled = campaignStart ? getUnlockedDays(campaignStart, new Date(), days.length) : days.length;
  const hasPreviewDay = typeof through === 'string' && /^(?:[0-9]|1[0-2])$/.test(through);
  const preview = hasPreviewDay ? Number(through) : scheduled;
  const selected = typeof day === 'string' && /^(?:[1-9]|1[0-2])$/.test(day) ? Number(day) : (hasPreviewDay || campaignStart ? preview : 1);
  return <Calendar key={`${preview}-${selected}`} initialThrough={preview} initialDay={Math.min(selected, preview)} />;
}
