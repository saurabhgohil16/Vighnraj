import { createClient } from 'next-sanity';

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: false, // Set to false to ensure fresh data during development
});

/**
 * Fetches all history milestones, ordered chronologically by year.
 */
export async function getHistoryMilestones() {
  const query = `*[_type == "historyMilestone"] | order(year asc) {
    _id,
    year,
    title,
    description,
    "publicId": image.public_id,
    "url": image.secure_url
  }`;
  return client.fetch(query, {}, { cache: 'no-store' });
}

/**
 * Fetches all gallery media items, ordered by newest first.
 */
export async function getGalleryMedia() {
  const query = `*[_type == "galleryMedia"] | order(year desc) {
    _id,
    title,
    category,
    year,
    mediaType,
    "publicId": media.public_id,
    "url": media.secure_url
  }`;
  return client.fetch(query, {}, { cache: 'no-store' });
}
