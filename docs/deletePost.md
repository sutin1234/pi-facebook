# Delete Post

Deletes a Facebook Page post by its post ID.

## Usage

```typescript
import { FacebookClient } from '../src/facebook.js';

const client = new FacebookClient(PAGE_ID, TOKEN);
const result = await client.deletePost('123456789_987654321');
// { success: true }
```

### Tool Wrapper

```typescript
import { facebook_delete_post } from '../src/tools/deletePost.js';

await facebook_delete_post(PAGE_ID, TOKEN, '123456789_987654321');
```

## API

- **Method:** `DELETE`
- **Endpoint:** `https://graph.facebook.com/{{version}}/{{postId}}`
- **Params:** `{ access_token }`
- **Returns:** `{ success: true }`

## Notes

- The post ID format is typically `{pageId}_{postId}`.
- Deletion is permanent and cannot be undone.
- Only posts created by your app/page can be deleted via the API.
