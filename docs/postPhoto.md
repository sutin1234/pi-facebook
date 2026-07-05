# Post Photo

Publishes a photo (by URL) with an optional caption to the Facebook Page.

## Usage

```typescript
import { FacebookClient } from '../src/facebook.js';

const client = new FacebookClient(PAGE_ID, TOKEN);

// With caption
const result = await client.postPhoto({
  url: 'https://example.com/photo.jpg',
  message: 'Amazing view!',
});
// { id: "123456789_987654321" }

// Without caption
const result2 = await client.postPhoto({
  url: 'https://example.com/photo.jpg',
});
// { id: "123456789_987654322" }
```

### Tool Wrapper

```typescript
import { facebook_post_photo } from '../src/tools/postPhoto.js';

// With caption
await facebook_post_photo(PAGE_ID, TOKEN, 'https://...', 'Caption text');

// Without caption
await facebook_post_photo(PAGE_ID, TOKEN, 'https://...');
```

## API

- **Method:** `POST`
- **Endpoint:** `https://graph.facebook.com/{{version}}/{{pageId}}/photos`
- **Params:** `{ url, message?, access_token }`
- **Returns:** `{ id: string }`

## Notes

- The `url` must be a publicly accessible image URL.
- Supported image formats: JPEG, PNG, GIF, BMP (depends on Facebook's acceptance).
- The `message` field is optional — omit it to post a photo with no caption.
