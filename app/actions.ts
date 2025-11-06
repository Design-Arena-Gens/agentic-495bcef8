import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { generateCampaignStrategy, generateSocialPost } from '@/lib/marketingAgent';
import type { CampaignObjective, CampaignStrategyInput, PlatformKey } from '@/lib/types';
import { publishPayload } from '@/lib/platforms';

const strategySchema = z.object({
  objective: z.enum([
    'brand_awareness',
    'lead_generation',
    'portfolio_showcase',
    'community_engagement',
    'product_launch'
  ]),
  focusPillar: z.string(),
  targetAudience: z.string(),
  callToAction: z.string(),
  promotionFocus: z.string().optional()
});

const postSchema = z.object({
  platform: z.enum(['instagram', 'facebook', 'linkedin', 'pinterest']),
  objective: z.string()
});

const publishSchema = z.object({
  platform: z.enum(['instagram', 'facebook', 'linkedin', 'pinterest']),
  caption: z.string().min(10),
  mediaUrl: z.string().url().optional(),
  title: z.string().optional(),
  description: z.string().optional()
});

export async function generateStrategyAction(input: CampaignStrategyInput) {
  const parsed = strategySchema.parse(input);
  const strategy = generateCampaignStrategy(parsed as CampaignStrategyInput);
  return strategy;
}

export async function generatePostAction(input: { platform: PlatformKey; objective: string }) {
  const parsed = postSchema.parse(input);
  const post = generateSocialPost(parsed.platform, parsed.objective);
  return post;
}

export async function publishPostAction(input: {
  platform: PlatformKey;
  caption: string;
  mediaUrl?: string;
  title?: string;
  description?: string;
}) {
  const parsed = publishSchema.parse(input);
  const payload = {
    platform: parsed.platform,
    caption: parsed.caption,
    mediaUrl: parsed.mediaUrl,
    title: parsed.title,
    description: parsed.description
  };
  const result = await publishPayload(payload);
  revalidatePath('/');
  return result;
}
