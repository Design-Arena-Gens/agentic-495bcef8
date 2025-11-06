'use client';

import { useMemo, useState } from 'react';
import { buildWeeklyCalendar } from '@/lib/calendar';

const pillars = [
  'Spatial Storytelling',
  'Material Mastery',
  'Sustainable Elegance',
  'Digital Visualization'
];

const platformLabels: Record<string, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  pinterest: 'Pinterest'
};

export function ContentCalendar() {
  const [focusPillar, setFocusPillar] = useState<string>('Spatial Storytelling');
  const calendar = useMemo(() => buildWeeklyCalendar(focusPillar), [focusPillar]);

  return (
    <section className="rounded-3xl bg-white p-6 shadow-md">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl">Seven-Day Campaign Calendar</h2>
          <p className="text-sm text-brand/80">
            Auto-generated posting plan aligned to the current campaign pillar.
          </p>
        </div>
        <select
          value={focusPillar}
          onChange={(event) => setFocusPillar(event.target.value)}
          className="rounded-xl border border-brand/20 px-3 py-2 text-xs font-semibold uppercase tracking-wide focus:border-brand focus:outline-none"
        >
          {pillars.map((pillar) => (
            <option key={pillar} value={pillar}>
              {pillar}
            </option>
          ))}
        </select>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {calendar.map((entry) => (
          <div key={entry.id} className="rounded-2xl border border-brand/10 bg-brand/5 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-brand">{entry.dateLabel}</span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize text-brand">
                {platformLabels[entry.platform]}
              </span>
            </div>
            <p className="mt-3 text-sm font-semibold text-brand">{entry.theme}</p>
            <p className="mt-2 text-sm text-brand/80">Format: {entry.format}</p>
            <p className="mt-2 text-xs text-brand/70">{entry.notes}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
