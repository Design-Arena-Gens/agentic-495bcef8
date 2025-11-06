"use client";

import { Hero } from '@/components/Hero';
import { PersonaPanel } from '@/components/PersonaPanel';
import { StrategyPlanner } from '@/components/StrategyPlanner';
import { PostGenerator } from '@/components/PostGenerator';
import { ContentCalendar } from '@/components/ContentCalendar';
import { AutomationPipeline } from '@/components/AutomationPipeline';
import { InsightsPanel } from '@/components/InsightsPanel';

export default function Home() {
  return (
    <main className="flex flex-col gap-8 pb-16">
      <Hero />
      <div className="grid gap-8 lg:grid-cols-[2fr,1fr]">
        <div className="flex flex-col gap-8">
          <StrategyPlanner />
          <PostGenerator />
        </div>
        <PersonaPanel />
      </div>
      <ContentCalendar />
      <AutomationPipeline />
      <InsightsPanel />
    </main>
  );
}
