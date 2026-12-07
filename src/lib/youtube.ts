import { SITE_CONFIG } from './site-config';

export interface YouTubeVideoItem {
  videoId: string;
  title: string;
  publishedAt: string;
  thumbnail: string;
  url: string;
}

// Verified latest uploads from https://www.youtube.com/@har_ghar_gita (fallback if offline/sandboxed)
export const FALLBACK_LATEST_VIDEOS: YouTubeVideoItem[] = [
  {
    videoId: 'NMHk8yERBLI',
    title: 'Daily Bhagavad Gita Chanting | Chapter 2 | Shloka ।।२.२०।।',
    publishedAt: '2026-12-07',
    thumbnail: 'https://i.ytimg.com/vi/NMHk8yERBLI/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=NMHk8yERBLI',
  },
  {
    videoId: '9nvfpKLQVF0',
    title: 'Daily Bhagavad Gita Chanting | Chapter 2 | Shloka ।।२.१९।।',
    publishedAt: '2026-12-06',
    thumbnail: 'https://i.ytimg.com/vi/9nvfpKLQVF0/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=9nvfpKLQVF0',
  },
  {
    videoId: 'LjaevkLY69g',
    title: 'Daily Bhagavad Gita Chanting | Chapter 2 | Shloka ।।२.१८।।',
    publishedAt: '2026-12-05',
    thumbnail: 'https://i.ytimg.com/vi/LjaevkLY69g/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=LjaevkLY69g',
  },
  {
    videoId: 'o-771SLL9uU',
    title: 'Bhagavad Gita Chanting Chapter - 11',
    publishedAt: '2026-12-04',
    thumbnail: 'https://i.ytimg.com/vi/o-771SLL9uU/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=o-771SLL9uU',
  },
  {
    videoId: 'fzNIxAa9Ccg',
    title: 'Daily Bhagavad Gita Chanting | Chapter 2 | Shloka ।।२.१७।।',
    publishedAt: '2026-12-04',
    thumbnail: 'https://i.ytimg.com/vi/fzNIxAa9Ccg/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=fzNIxAa9Ccg',
  },
  {
    videoId: 'lbQtN3zs3bs',
    title: 'Daily Bhagavad Gita Chanting | Chapter 2 | Shloka ।।२.१६।।',
    publishedAt: '2026-12-03',
    thumbnail: 'https://i.ytimg.com/vi/lbQtN3zs3bs/hqdefault.jpg',
    url: 'https://www.youtube.com/watch?v=lbQtN3zs3bs',
  },
];

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

export async function getLatestHarGharGitaVideos(limit = 6): Promise<YouTubeVideoItem[]> {
  const channelId = SITE_CONFIG.socials.youtubeChannelId;
  const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

  try {
    const res = await fetch(feedUrl, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return FALLBACK_LATEST_VIDEOS.slice(0, limit);

    const xml = await res.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
    const parsed: YouTubeVideoItem[] = [];

    for (const entry of entries.slice(0, limit)) {
      const block = entry[1];
      const videoId = (block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1];
      const rawTitle = (block.match(/<title>([^<]+)<\/title>/) || [])[1];
      const published = (block.match(/<published>([^<]+)<\/published>/) || [])[1] || '';

      if (videoId && rawTitle) {
        parsed.push({
          videoId,
          title: decodeXmlEntities(rawTitle.trim()),
          publishedAt: published.slice(0, 10),
          thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          url: `https://www.youtube.com/watch?v=${videoId}`,
        });
      }
    }

    return parsed.length > 0 ? parsed : FALLBACK_LATEST_VIDEOS.slice(0, limit);
  } catch {
    return FALLBACK_LATEST_VIDEOS.slice(0, limit);
  }
}
