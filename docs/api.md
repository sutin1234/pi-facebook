# API Reference

## FacebookClient

Core class for interacting with the Facebook Graph API.

### Constructor

```typescript
new FacebookClient(pageId: string, token: string, version?: string)
```

| Param   | Type     | Default | Description           |
|---------|----------|---------|-----------------------|
| pageId  | `string` | —       | Facebook Page ID      |
| token   | `string` | —       | Page Access Token     |
| version | `string` | `v24.0` | Graph API version     |

---

### `postText(message)`

Post a text-only message to the page feed.

- **Method:** POST `/{{version}}/{{pageId}}/feed`
- **Params:** `{ message, access_token }`
- **Returns:** `{ id: string }`

---

### `postPhoto({ url, message? })`

Post a photo with an optional caption.

- **Method:** POST `/{{version}}/{{pageId}}/photos`
- **Params:** `{ url, message?, access_token }`
- **Returns:** `{ id: string }`

---

### `deletePost(postId)`

Delete a post by its ID.

- **Method:** DELETE `/{{version}}/{{postId}}`
- **Params:** `{ access_token }`
- **Returns:** `{ success: true }`

---

### `listPosts(limit?)`

Fetch recent posts from the page feed.

- **Method:** GET `/{{version}}/{{pageId}}/feed`
- **Params:** `{ access_token, limit }`
- **Returns:** `{ data: Post[], paging: Paging }`

---

### `getInsights(metric, period?)`

Get page insights metrics.

- **Method:** GET `/{{version}}/{{pageId}}/insights`
- **Params:** `{ metric, period, access_token }`
- **Returns:** `{ data: Insight[], paging: Paging }`

| Param   | Type     | Default | Description                                      |
|---------|----------|---------|--------------------------------------------------|
| metric  | `string` | —       | Comma-separated metric names                     |
| period  | `string` | `day`   | `day` \| `week` \| `days_28` \| `month` \| `lifetime` |

---

## Tool Wrappers

Each feature also provides a standalone async function for Pi agent MCP integration.

| Function               | File                      |
|------------------------|---------------------------|
| `facebook_post_text`   | `src/tools/postText.ts`   |
| `facebook_post_photo`  | `src/tools/postPhoto.ts`  |
| `facebook_delete_post` | `src/tools/deletePost.ts` |
| `facebook_list_posts`  | `src/tools/listPosts.ts`  |
| `facebook_get_insights`| `src/tools/getInsights.ts`|
