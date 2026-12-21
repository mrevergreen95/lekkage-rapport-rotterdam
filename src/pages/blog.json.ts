import { getCollection } from 'astro:content';
import { company } from '@/lib/data';

export async function GET() {
  const posts = (await getCollection('blog'))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
    .map((post) => ({
      slug: post.slug,
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate.toISOString(),
      category: post.data.category,
      readingTime: readingTimeOf(post.body),
      url: `${company.domain}/blog/${post.slug}`,
    }));

  return new Response(JSON.stringify(posts), {
    headers: { 'Content-Type': 'application/json' },
  });
}

function readingTimeOf(body?: string): string {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(3, Math.round(words / 220))} min leestijd`;
}
