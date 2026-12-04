import rss from '@astrojs/rss';
import { SITE } from '../site.config';
import { allPosts } from '../lib/posts';
export async function GET(context) {
  const posts = await allPosts();
  return rss({
    title: SITE.name, description: SITE.description, site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/${p.id}/` })),
  });
}
