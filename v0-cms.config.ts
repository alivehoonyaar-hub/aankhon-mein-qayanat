import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const status = z.enum(['draft', 'published']).default('published')

export const campaignSchema = z.object({
  title: z.string().min(1),
  status,
  artistName: z.string().min(1),
  artistLocation: z.string().min(1),
  storyIntro: fields.textarea(),
  storyBody: fields.textarea(),
  pullQuote: fields.textarea(),
  recordingNote: fields.textarea(),
  verseLyrics: fields.textarea(),
  chorusLyrics: fields.textarea(),
  highlightedLyric: fields.textarea(),
  arrangementNote: fields.textarea(),
  productionNote: fields.textarea(),
  originalStyle: z.string().min(1),
  winterStyle: z.string().min(1),
  originalTimeline: z.string().min(1),
  winterTimeline: z.string().min(1),
  originalDuration: z.string().min(1),
  winterDuration: z.string().min(1),
  artistBio: fields.textarea(),
  inquiryEmail: fields.email(),
  inquiryPhone: z.string().min(8),
})

export const releaseSchema = z.object({
  title: z.string().min(1),
  status,
  releaseDate: z.string().min(1),
  dateLabel: z.string().min(1),
  releaseType: z.string().min(1),
  duration: z.string().min(1),
  sortOrder: z.number().int(),
  versionRole: z.enum(['winter', 'original', 'catalog']).default('catalog'),
  spotifyTrackId: z.string().min(1),
  appleMusicUrl: fields.url(),
  youtubeMusicUrl: fields.url().optional(),
  previewUrl: fields.url(),
  cover: fields.image().optional(),
})

export const milestoneSchema = z.object({
  title: z.string().min(1),
  status,
  detail: z.string().min(1),
  sortOrder: z.number().int(),
})

export type CampaignData = z.infer<typeof campaignSchema>
export type ReleaseData = z.infer<typeof releaseSchema>
export type MilestoneData = z.infer<typeof milestoneSchema>

export default defineConfig({
  collections: {
    campaign: defineCollection({
      label: 'Campaign',
      titleField: 'title',
      body: false,
      schema: campaignSchema,
    }),
    discography: defineCollection({
      label: 'Discography',
      titleField: 'title',
      body: false,
      schema: releaseSchema,
    }),
    milestones: defineCollection({
      label: 'Artist milestones',
      titleField: 'title',
      body: false,
      schema: milestoneSchema,
    }),
  },
})
