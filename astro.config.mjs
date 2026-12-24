import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// Tell search engines when each buying guide last changed, using the date in the guide itself.
function withGuideDate(item) {
  const guide = item.url.match(/\/guides\/([^/]+)\/$/)?.[1];
  if (guide) {
    const text = readFileSync(new URL(`./src/content/guides/${guide}.md`, import.meta.url), 'utf8');
    item.lastmod = new Date(text.match(/^updated:\s*(\S+)/m)[1]).toISOString();
  }
  return item;
}

export default defineConfig({
  site: 'https://www.vistrel.tech',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/thanks/'), serialize: withGuideDate })],
  build: { format: 'directory' },
});
