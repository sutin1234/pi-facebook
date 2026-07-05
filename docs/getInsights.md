# Get Insights

Retrieves page analytics metrics from the Facebook Page Insights API.

## Usage

```typescript
import { FacebookClient } from '../src/facebook.js';

const client = new FacebookClient(PAGE_ID, TOKEN);

// Single metric
const insights = await client.getInsights('page_impressions');
// { data: [ { name, period, values, ... } ], ... }

// Multiple metrics (comma-separated)
const insights2 = await client.getInsights(
  'page_impressions,page_engaged_users,page_fans',
  'day',
);
```

### Tool Wrapper

```typescript
import { facebook_get_insights } from '../src/tools/getInsights.js';

const insights = await facebook_get_insights(
  PAGE_ID,
  TOKEN,
  'page_impressions',
  'day',
);
```

## API

- **Method:** `GET`
- **Endpoint:** `https://graph.facebook.com/{{version}}/{{pageId}}/insights`
- **Params:** `{ metric, period, access_token }`

| Param  | Type     | Default | Description                                                      |
|--------|----------|---------|------------------------------------------------------------------|
| metric | `string` | —       | One or more metric names (comma-separated)                       |
| period | `string` | `day`   | `day` \| `week` \| `days_28` \| `month` \| `lifetime`          |

## Common Metrics

| Metric                    | Description                              |
|---------------------------|------------------------------------------|
| `page_impressions`        | Number of times any content from the Page entered a person's screen |
| `page_engaged_users`      | Number of people who engaged with the Page |
| `page_fans`               | Total number of people who like the Page |
| `page_fan_adds`           | Number of new Page likes                 |
| `page_reactions`          | Number of reactions to Page posts        |
| `page_post_engagements`   | Number of clicks on any content          |
| `page_views_total`        | Total number of Page views               |

## Notes

- Insights availability depends on Page activity and Facebook's data retention policies.
- Some metrics require specific permissions (`pages_read_engagement`).
- The `lifetime` period returns cumulative values since the Page was created.
