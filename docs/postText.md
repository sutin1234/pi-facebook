# Post Text

Publishes a plain-text message to the Facebook Page feed.

## Usage

```typescript
import { FacebookClient } from '../src/facebook.js';

const client = new FacebookClient(PAGE_ID, TOKEN);
const result = await client.postText('Hello, world!');
// { id: "123456789_987654321" }
```

### Tool Wrapper

```typescript
import { facebook_post_text } from '../src/tools/postText.js';

const result = await facebook_post_text(PAGE_ID, TOKEN, 'Hello, world!');
```

## API

- **Method:** `POST`
- **Endpoint:** `https://graph.facebook.com/{{version}}/{{pageId}}/feed`
- **Params:** `{ message, access_token }`
- **Returns:** `{ id: string }`

## Error Handling

The API may return errors for invalid tokens, missing permissions, or duplicate content. All errors are thrown as axios errors — wrap calls in try/catch for production use.
