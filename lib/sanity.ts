import { createClient } from '@sanity/client'

export const client = createClient({
  // Public IDs (also visible in image URLs); fallback lets Preview deployments build.
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'c9ppa350',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
})