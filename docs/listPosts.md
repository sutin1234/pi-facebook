# List Posts

Fetches the most recent posts from the Facebook Page feed.

## Usage

```typescript
import { FacebookClient } from '../src/facebook.js';

const client = new FacebookClient(PAGE_ID, TOKEN);

// Get latest 5 posts
const posts = await client.listPosts(5);
// { data: [ { id, message, created_time, ... }, ... ], paging: { ... } }

// Default limit is 10
const posts10 = await client.listPosts();
```

### Tool Wrapper

```typescript
import { facebook_list_posts } from '../src/tools/listPosts.js';

const posts = await facebook_list_posts(PAGE_ID, TOKEN, 10);
```

## API

- **Method:** `GET`
- **Endpoint:** `https://graph.facebook.com/{{version}}/{{pageId}}/feed`
- **Params:** `{ access_token, limit }`
- **Returns:**
  ```typescript
  {
    data: Array<{
      id: string;
      message?: string;
      created_time: string;
      story?: string;
      attachments?: { data: Attachment[] };
      // ...
    }>;
    paging: {
      cursors: { before: string; after: string };
      next?: string;
      previous?: string;
    };
  }
  ```

## Pagination

Use `paging.cursors.after` for cursor-based pagination with `?after=` query param when calling the API directly.
