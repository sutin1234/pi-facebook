import { FacebookClient } from '../facebook.js';

/**
 * Fetch the most recent posts from the Facebook Page feed.
 * @param pageId - Facebook Page ID
 * @param token - Page Access Token
 * @param limit - Maximum number of posts to return (default 10)
 */
export async function facebook_list_posts(
  pageId: string,
  token: string,
  limit = 10,
) {
  const client = new FacebookClient(pageId, token);
  return client.listPosts(limit);
}
