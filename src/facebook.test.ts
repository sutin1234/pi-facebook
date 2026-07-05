import { describe, it, expect, vi } from 'vitest';
import axios from 'axios';
import { FacebookClient } from './facebook.js';

vi.mock('axios');

const PAGE_ID = '123456';
const TOKEN = 'test-token';
const VERSION = 'v24.0';

describe('FacebookClient', () => {
  let client: FacebookClient;

  beforeEach(() => {
    vi.clearAllMocks();
    client = new FacebookClient(PAGE_ID, TOKEN, VERSION);
  });

  describe('postText', () => {
    it('should post a text message to feed', async () => {
      const mockData = { id: `${PAGE_ID}_post1` };
      vi.mocked(axios.post).mockResolvedValue({ data: mockData });

      const result = await client.postText('Hello!');

      expect(axios.post).toHaveBeenCalledWith(
        `https://graph.facebook.com/${VERSION}/${PAGE_ID}/feed`,
        null,
        { params: { message: 'Hello!', access_token: TOKEN } },
      );
      expect(result).toEqual(mockData);
    });
  });

  describe('postPhoto', () => {
    it('should post a photo with caption', async () => {
      const mockData = { id: `${PAGE_ID}_photo1` };
      vi.mocked(axios.post).mockResolvedValue({ data: mockData });

      const result = await client.postPhoto({
        url: 'https://example.com/img.jpg',
        message: 'Nice pic',
      });

      expect(axios.post).toHaveBeenCalledWith(
        `https://graph.facebook.com/${VERSION}/${PAGE_ID}/photos`,
        null,
        {
          params: {
            url: 'https://example.com/img.jpg',
            access_token: TOKEN,
            message: 'Nice pic',
          },
        },
      );
      expect(result).toEqual(mockData);
    });

    it('should post a photo without caption', async () => {
      vi.mocked(axios.post).mockResolvedValue({ data: { id: `${PAGE_ID}_photo2` } });

      const result = await client.postPhoto({
        url: 'https://example.com/img.jpg',
      });

      expect(axios.post).toHaveBeenCalledWith(
        `https://graph.facebook.com/${VERSION}/${PAGE_ID}/photos`,
        null,
        {
          params: {
            url: 'https://example.com/img.jpg',
            access_token: TOKEN,
          },
        },
      );
      expect(result).toEqual({ id: `${PAGE_ID}_photo2` });
    });
  });

  describe('deletePost', () => {
    it('should delete a post by ID', async () => {
      const mockData = { success: true };
      vi.mocked(axios.delete).mockResolvedValue({ data: mockData });

      const result = await client.deletePost(`${PAGE_ID}_post1`);

      expect(axios.delete).toHaveBeenCalledWith(
        `https://graph.facebook.com/${VERSION}/${PAGE_ID}_post1`,
        { params: { access_token: TOKEN } },
      );
      expect(result).toEqual(mockData);
    });
  });

  describe('listPosts', () => {
    it('should fetch posts with default limit', async () => {
      const mockData = { data: [{ id: '1' }, { id: '2' }], paging: {} };
      vi.mocked(axios.get).mockResolvedValue({ data: mockData });

      const result = await client.listPosts();

      expect(axios.get).toHaveBeenCalledWith(
        `https://graph.facebook.com/${VERSION}/${PAGE_ID}/feed`,
        { params: { access_token: TOKEN, limit: 10 } },
      );
      expect(result).toEqual(mockData);
    });

    it('should fetch posts with custom limit', async () => {
      vi.mocked(axios.get).mockResolvedValue({ data: { data: [], paging: {} } });

      await client.listPosts(5);

      expect(axios.get).toHaveBeenCalledWith(
        `https://graph.facebook.com/${VERSION}/${PAGE_ID}/feed`,
        { params: { access_token: TOKEN, limit: 5 } },
      );
    });
  });

  describe('getInsights', () => {
    it('should fetch insights with metric and default period', async () => {
      const mockData = { data: [{ name: 'page_impressions', values: [] }] };
      vi.mocked(axios.get).mockResolvedValue({ data: mockData });

      const result = await client.getInsights('page_impressions');

      expect(axios.get).toHaveBeenCalledWith(
        `https://graph.facebook.com/${VERSION}/${PAGE_ID}/insights`,
        {
          params: {
            metric: 'page_impressions',
            period: 'day',
            access_token: TOKEN,
          },
        },
      );
      expect(result).toEqual(mockData);
    });

    it('should fetch insights with custom period', async () => {
      vi.mocked(axios.get).mockResolvedValue({ data: { data: [] } });

      await client.getInsights('page_impressions,page_fans', 'week');

      expect(axios.get).toHaveBeenCalledWith(
        `https://graph.facebook.com/${VERSION}/${PAGE_ID}/insights`,
        {
          params: {
            metric: 'page_impressions,page_fans',
            period: 'week',
            access_token: TOKEN,
          },
        },
      );
    });
  });
});
