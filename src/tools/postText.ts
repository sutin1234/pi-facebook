import { FacebookClient } from '../facebook.js';

/**
 * Post a text-only message to the Facebook Page feed.
 * @param pageId - Facebook Page ID
 * @param token - Page Access Token
 * @param message - The text content of the post
 */
export async function facebook_post_text(
  pageId: string,
  token: string,
  message: string,
) {
  const client = new FacebookClient(pageId, token);
  return client.postText(message);
}
