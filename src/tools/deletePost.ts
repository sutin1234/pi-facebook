import { FacebookClient } from '../facebook.js';

/**
 * Delete a post from the Facebook Page by its post ID.
 * @param pageId - Facebook Page ID
 * @param token - Page Access Token
 * @param postId - The ID of the post to delete (e.g. `{pageId}_{postId}`)
 */
export async function facebook_delete_post(
  pageId: string,
  token: string,
  postId: string,
) {
  const client = new FacebookClient(pageId, token);
  return client.deletePost(postId);
}
