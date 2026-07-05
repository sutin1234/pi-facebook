import { describe, it, expect, vi } from 'vitest';
import axios from 'axios';
import { facebook_post_text } from './postText.js';
import { facebook_post_photo } from './postPhoto.js';
import { facebook_delete_post } from './deletePost.js';
import { facebook_list_posts } from './listPosts.js';
import { facebook_get_insights } from './getInsights.js';

vi.mock('axios');

const PAGE_ID = '123456';
const TOKEN = 'test-token';

describe('facebook_post_text', () => {
  it('should post text via client', async () => {
    vi.mocked(axios.post).mockResolvedValue({ data: { id: '123' } });
    const result = await facebook_post_text(PAGE_ID, TOKEN, 'Hello');
    expect(result).toEqual({ id: '123' });
  });
});

describe('facebook_post_photo', () => {
  it('should post photo with caption', async () => {
    vi.mocked(axios.post).mockResolvedValue({ data: { id: '456' } });
    const result = await facebook_post_photo(PAGE_ID, TOKEN, 'https://img.jpg', 'Caption');
    expect(result).toEqual({ id: '456' });
  });

  it('should post photo without caption', async () => {
    vi.mocked(axios.post).mockResolvedValue({ data: { id: '789' } });
    const result = await facebook_post_photo(PAGE_ID, TOKEN, 'https://img.jpg');
    expect(result).toEqual({ id: '789' });
  });
});

describe('facebook_delete_post', () => {
  it('should delete a post', async () => {
    vi.mocked(axios.delete).mockResolvedValue({ data: { success: true } });
    const result = await facebook_delete_post(PAGE_ID, TOKEN, '123_456');
    expect(result).toEqual({ success: true });
  });
});

describe('facebook_list_posts', () => {
  it('should list posts with limit', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: { data: [] } });
    const result = await facebook_list_posts(PAGE_ID, TOKEN, 5);
    expect(result).toEqual({ data: [] });
  });
});

describe('facebook_get_insights', () => {
  it('should get insights', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: { data: [] } });
    const result = await facebook_get_insights(PAGE_ID, TOKEN, 'page_impressions', 'day');
    expect(result).toEqual({ data: [] });
  });
});
