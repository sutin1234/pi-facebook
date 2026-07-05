import { FacebookClient } from '../facebook.js';

/**
 * Post a photo (by URL) with an optional caption to the Facebook Page.
 * @param pageId - Facebook Page ID
 * @param token - Page Access Token
 * @param url - Public URL of the image
 * @param message - Optional caption text
 */
export async function facebook_post_photo(
  pageId: string,
  token: string,
  url: string,
  message?: string,
) {
  const client = new FacebookClient(pageId, token);
  const params: { url: string; message?: string } = { url };
  if (message !== undefined) params.message = message;
  return client.postPhoto(params);
}
