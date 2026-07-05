import axios from 'axios';

/**
 * Facebook Graph API client for interacting with a Facebook Page.
 */
export class FacebookClient {
  constructor(
    private pageId: string,
    private token: string,
    private version = 'v24.0',
  ) {}

  /**
   * Post a text-only message to the page feed.
   * @param message - The text content of the post
   */
  async postText(message: string) {
    const url = `https://graph.facebook.com/${this.version}/${this.pageId}/feed`;
    const { data } = await axios.post(url, null, {
      params: { message, access_token: this.token },
    });
    return data;
  }

  /**
   * Post a photo with an optional caption to the page.
   * @param params.url - Public URL of the image
   * @param params.message - Optional caption text
   */
  async postPhoto(params: { url: string; message?: string }) {
    const endpoint = `https://graph.facebook.com/${this.version}/${this.pageId}/photos`;
    const query: Record<string, string> = {
      url: params.url,
      access_token: this.token,
    };
    if (params.message !== undefined) query.message = params.message;
    const { data } = await axios.post(endpoint, null, { params: query });
    return data;
  }

  /**
   * Delete a post by its ID.
   * @param postId - The ID of the post to delete (e.g. `{pageId}_{postId}`)
   */
  async deletePost(postId: string) {
    const url = `https://graph.facebook.com/${this.version}/${postId}`;
    const { data } = await axios.delete(url, {
      params: { access_token: this.token },
    });
    return data;
  }

  /**
   * Fetch recent posts from the page feed.
   * @param limit - Maximum number of posts to return (default 10)
   */
  async listPosts(limit = 10) {
    const url = `https://graph.facebook.com/${this.version}/${this.pageId}/feed`;
    const { data } = await axios.get(url, {
      params: { access_token: this.token, limit },
    });
    return data;
  }

  /**
   * Get page insights metrics.
   * @param metric - Comma-separated metric names (e.g. 'page_impressions,page_engaged_users')
   * @param period - Aggregation period: 'day', 'week', 'days_28', 'month', 'lifetime' (default 'day')
   */
  async getInsights(metric: string, period = 'day') {
    const url = `https://graph.facebook.com/${this.version}/${this.pageId}/insights`;
    const { data } = await axios.get(url, {
      params: { metric, period, access_token: this.token },
    });
    return data;
  }
}
