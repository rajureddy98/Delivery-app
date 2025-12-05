import { createClient } from 'contentful';

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_DELIVERY_TOKEN!
});

export async function getBanners() {
  const res = await client.getEntries({ content_type: 'banner' });
  return res.items;
}
