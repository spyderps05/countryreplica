import { describe, expect, it } from 'vitest';
import { FEEDS, parseNews } from '../adapters/culture/news.ts';

const NOW = Date.parse('2026-04-13T12:00:00Z');
const item = (title: string, o: { date?: string; link?: string; desc?: string } = {}) =>
  `<item><title><![CDATA[${title}]]></title><link>${o.link ?? 'https://www.dawn.com/news/' + encodeURIComponent(title.slice(0, 16))}</link><pubDate>${o.date ?? 'Mon, 13 Apr 2026 10:00:00 +0000'}</pubDate><description><![CDATA[${o.desc ?? 'Full paragraph that must not appear.'}]]></description></item>`;
const feed = (...items: string[]) => `<?xml version="1.0"?><rss><channel><title>Test</title>${items.join('')}</channel></rss>`;

describe('Islamabad news headlines', () => {
  it('lists Pakistan RSS feeds', () => {
    expect(FEEDS.map((f) => f[0])).toEqual(['dawn-rss', 'thenews-rss', 'nation-rss', 'tribune-rss']);
  });

  it('keeps headline and link only', () => {
    const [e] = parseNews(feed(item('Margalla Hills trail reopens after rain')), 'dawn-rss', 'Dawn', NOW);
    expect(e.title).toBe('Margalla Hills trail reopens after rain');
    expect(e.detail).toBe('Dawn');
    expect(e.kind).toBe('news');
    expect(JSON.stringify(e)).not.toContain('Full paragraph');
    expect(e.lat).toBeUndefined();
  });

  it('drops crime and tragedy headlines', () => {
    const got = parseNews(feed(
      item('Police arrest suspect in Blue Area'),
      item('Man killed in I-8 crash'),
      item('CDA announces new feeder timetable'),
    ), 'dawn-rss', 'Dawn', NOW);
    expect(got.map((e) => e.title)).toEqual(['CDA announces new feeder timetable']);
  });
});
