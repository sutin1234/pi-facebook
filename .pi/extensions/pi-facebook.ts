import type { ExtensionAPI } from '@earendil-works/pi-coding-agent';
import { Type } from 'typebox';
import { facebook_post_text } from '../../src/tools/postText.js';
import { facebook_post_photo } from '../../src/tools/postPhoto.js';
import { facebook_delete_post } from '../../src/tools/deletePost.js';
import { facebook_list_posts } from '../../src/tools/listPosts.js';
import { facebook_get_insights } from '../../src/tools/getInsights.js';

export default function (pi: ExtensionAPI) {
  // ─── Helper: resolve env ───────────────────────────────
  function getEnv(key: string): string {
    const val = process.env[key];
    if (!val) throw new Error(`Missing env: ${key}`);
    return val;
  }

  // ─── facebook_post_text ────────────────────────────────
  pi.registerTool({
    name: 'facebook_post_text',
    label: 'Facebook Post Text',
    description: 'Post a text message to the Facebook Page feed.',
    parameters: Type.Object({
      message: Type.String({ description: 'The text content to post' }),
    }),
    promptSnippet: 'Post a text message to the connected Facebook Page',
    async execute(_toolCallId, params, _signal, _onUpdate, _ctx) {
      const pageId = getEnv('FACEBOOK_PAGE_ID');
      const token = getEnv('FACEBOOK_PAGE_TOKEN');
      const result = await facebook_post_text(pageId, token, params.message);
      return { content: [{ type: 'text', text: JSON.stringify(result) }], details: result };
    },
  });

  // ─── facebook_post_photo ───────────────────────────────
  pi.registerTool({
    name: 'facebook_post_photo',
    label: 'Facebook Post Photo',
    description: 'Post a photo (by URL) with an optional caption to the Facebook Page.',
    parameters: Type.Object({
      url: Type.String({ description: 'Public URL of the image' }),
      message: Type.Optional(Type.String({ description: 'Optional caption text' })),
    }),
    promptSnippet: 'Post a photo with optional caption to the connected Facebook Page',
    async execute(_toolCallId, params, _signal, _onUpdate, _ctx) {
      const pageId = getEnv('FACEBOOK_PAGE_ID');
      const token = getEnv('FACEBOOK_PAGE_TOKEN');
      const result = await facebook_post_photo(pageId, token, params.url, params.message);
      return { content: [{ type: 'text', text: JSON.stringify(result) }], details: result };
    },
  });

  // ─── facebook_delete_post ──────────────────────────────
  pi.registerTool({
    name: 'facebook_delete_post',
    label: 'Facebook Delete Post',
    description: 'Delete a post from the Facebook Page by its post ID.',
    parameters: Type.Object({
      postId: Type.String({ description: 'The ID of the post to delete (e.g. {pageId}_{postId})' }),
    }),
    promptSnippet: 'Delete a post from the connected Facebook Page',
    async execute(_toolCallId, params, _signal, _onUpdate, _ctx) {
      const pageId = getEnv('FACEBOOK_PAGE_ID');
      const token = getEnv('FACEBOOK_PAGE_TOKEN');
      const result = await facebook_delete_post(pageId, token, params.postId);
      return { content: [{ type: 'text', text: JSON.stringify(result) }], details: result };
    },
  });

  // ─── facebook_list_posts ───────────────────────────────
  pi.registerTool({
    name: 'facebook_list_posts',
    label: 'Facebook List Posts',
    description: 'Fetch the most recent posts from the Facebook Page feed.',
    parameters: Type.Object({
      limit: Type.Optional(
        Type.Number({ description: 'Maximum number of posts to return (default 10)', default: 10 }),
      ),
    }),
    promptSnippet: 'List recent posts from the connected Facebook Page',
    async execute(_toolCallId, params, _signal, _onUpdate, _ctx) {
      const pageId = getEnv('FACEBOOK_PAGE_ID');
      const token = getEnv('FACEBOOK_PAGE_TOKEN');
      const result = await facebook_list_posts(pageId, token, params.limit ?? 10);
      return { content: [{ type: 'text', text: JSON.stringify(result) }], details: result };
    },
  });

  // ─── facebook_get_insights ─────────────────────────────
  pi.registerTool({
    name: 'facebook_get_insights',
    label: 'Facebook Get Insights',
    description: 'Get page insights metrics from the Facebook Page.',
    parameters: Type.Object({
      metric: Type.String({
        description:
          "Comma-separated metric names, e.g. 'page_impressions,page_engaged_users'",
      }),
      period: Type.Optional(
        Type.String({
          description: "Aggregation period: 'day' | 'week' | 'days_28' | 'month' | 'lifetime'",
          default: 'day',
        }),
      ),
    }),
    promptSnippet: 'Get insights metrics from the connected Facebook Page',
    async execute(_toolCallId, params, _signal, _onUpdate, _ctx) {
      const pageId = getEnv('FACEBOOK_PAGE_ID');
      const token = getEnv('FACEBOOK_PAGE_TOKEN');
      const result = await facebook_get_insights(pageId, token, params.metric, params.period ?? 'day');
      return { content: [{ type: 'text', text: JSON.stringify(result) }], details: result };
    },
  });
}
