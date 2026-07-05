import { FacebookClient } from '../facebook.js';

/**
 * Get page insights metrics from the Facebook Page.
 * @param pageId - Facebook Page ID
 * @param token - Page Access Token
 * @param metric - Comma-separated metric names (e.g. 'page_impressions,page_engaged_users')
 * @param period - Aggregation period: 'day' | 'week' | 'days_28' | 'month' | 'lifetime' (default 'day')
 */
export async function facebook_get_insights(
  pageId: string,
  token: string,
  metric: string,
  period = 'day',
) {
  const client = new FacebookClient(pageId, token);
  return client.getInsights(metric, period);
}
