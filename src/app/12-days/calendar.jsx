'use client';

import { useState } from 'react';
import { days } from './stories';
import styles from './calendar.module.css';

const icons = {
  flag: 'M5 21V3m0 1h14l-4 4 4 4H5',
  people: 'M15 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4m-5-6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8',
  target: 'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 9-9m-2 0h2v2',
  star: 'm12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-3-5.5 3 1-6.2L3 9.6l6.2-.9L12 3Z',
  cap: 'm2 10 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v6',
  cup: 'M6 8h12l-2 12H8L6 8ZM5 8h14m-7 0 2-5h4',
  shirt: 'm8 4-5 3 2 5 3-1v9h8v-9l3 1 2-5-5-3c-2 3-6 3-8 0Z',
  heart: 'M12 20 4 12a5 5 0 0 1 8-6 5 5 0 0 1 8 6l-8 8Z',
  golf: 'M12 20V3l7 3-7 4m-4 8c-3 1-4 3 4 3s7-2 4-3',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm2-2v4m10-4v4M3 10h18m-13 5 2 2 5-4',
  lock: 'M6 10h12v10H6V10Zm3 0V7a3 3 0 0 1 6 0v3m-3 4v2',
};

function Icon({ name }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>;
}

export default function Calendar({ initialThrough, initialDay }) {
  const [through, setThrough] = useState(initialThrough);
  const [selected, setSelected] = useState(initialDay);
  const story = selected > 0 ? days[selected - 1] : null;

  function updateLink(day, previewLimit) {
    const url = new URL(window.location.href);
    if (previewLimit !== undefined) url.searchParams.set('through', String(previewLimit));
    if (day) url.searchParams.set('day', String(day));
    else url.searchParams.delete('day');
    window.history.replaceState(null, '', url);
  }

  return (
    <main className={styles.campaign}>
      <div className={styles.shell}>
        <header className={styles.top}>
          <a href="/">← Booster Club home</a>
          <span className={styles.tag}>Preview only</span>
        </header>
        <div className={styles.hero}>
          <div className={styles.kicker}><span aria-hidden="true">✦</span> Centaurus Warriors Booster Club <span aria-hidden="true">✦</span></div>
          <h1>12 Days of <span>Christmas</span></h1>
          <p>Twelve stories about the people and programs that make Centaurus athletics possible. Open a door to see what’s behind it.</p>
        </div>
        <section className={styles.calendar} aria-label="Christmas calendar">
          <div className={styles.controls}>
            <p><strong>{through} / {days.length}</strong> doors unlocked</p>
            <label>
              <span>Preview as of</span>
              <select value={through} onChange={(event) => {
                const limit = Number(event.target.value);
                setThrough(limit);
                setSelected(limit);
                updateLink(limit, limit);
              }}>
                <option value={0}>Before kickoff</option>
                {days.map((_, i) => <option key={i} value={i + 1}>Day {i + 1}{i === days.length - 1 ? ' (all doors)' : ''}</option>)}
              </select>
            </label>
          </div>
          <ol className={styles.doors}>
            {days.map(({ title, icon }, i) => {
              const day = i + 1;
              const locked = day > through;
              return (
                <li key={title}>
                  <button type="button" className={styles.door} disabled={locked}
                    aria-pressed={day === selected} aria-controls="day-story"
                    onClick={() => {
                      setSelected(day);
                      updateLink(day);
                      const panel = document.getElementById('day-story');
                      if (panel.getBoundingClientRect().top >= window.innerHeight) {
                        panel.scrollIntoView({ block: 'start', behavior: 'instant' });
                      }
                    }}>
                    <span className={styles.doorTop}>
                      <span>DAY {String(day).padStart(2, '0')}</span>
                      <Icon name={locked ? 'lock' : icon} />
                    </span>
                    <span className={styles.doorLabel}>{locked ? 'Coming soon' : title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <article id="day-story" className={styles.story} aria-live="polite" aria-atomic="true">
            <div className={styles.storyNumber} aria-hidden="true">{String(selected || 1).padStart(2, '0')}</div>
            <div className={styles.storyText}>
              <p className={styles.storyKicker}>{story ? `Day ${selected} / ${days.length} · ${story.title}` : 'The countdown is on'}</p>
              <h2>{story?.headline ?? 'The first door opens at kickoff.'}</h2>
              <p>{story?.body ?? 'Choose a day in the preview menu to see how the calendar looks once doors start opening.'}</p>
              {story?.link && <a href={story.link[1]}>{story.link[0]} <span aria-hidden="true">↗</span></a>}
            </div>
          </article>
        </section>
        <footer className={styles.footer}>Every Warrior. Every team. <span aria-hidden="true">✦</span></footer>
      </div>
    </main>
  );
}
