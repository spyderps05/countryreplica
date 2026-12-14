import { defineAdapter, plain, ts, xmlAll, xmlText, type AdapterContext } from '../../../../server/src/core/adapter.ts';
import type { CityEvent } from '../../../../shared/model.ts';

/**
 * Islamabad / Pakistan news: headline and link only from public RSS feeds.
 * No excerpts, images or article text. Crime and tragedy headlines are dropped.
 */
export const FEEDS: [id: string, url: string, who: string, min: number][] = [
  ['dawn-rss', 'https://www.dawn.com/feeds/home', 'Dawn', 30],
  ['thenews-rss', 'https://www.thenews.com.pk/rss/1/1', 'The News', 30],
  ['nation-rss', 'https://www.nation.com.pk/rss/national', 'The Nation', 45],
  ['tribune-rss', 'https://tribune.com.pk/feed/home', 'Express Tribune', 30],
];

export const SKIP = /murder|homicide|shot|shooting|gunfire|gunman|stab|rape|sexual|assault|killed|kills|dies|died|dead|death|fatal|suicide|missing|overdose|arrest|charged|indict|sentenced|convicted|victim|obituar|blast|explosion|terror/i;
export const PAID = /^(sponsored|betting|exclude|partner content|paid post|advertorial)$/i;
const AD = /sportsbook|bonus code|promo code|\bodds\b|car review/i;

export function parseNews(xml: string, id: string, who: string, now = Date.now(), days = 2): CityEvent[] {
  const out: CityEvent[] = [];
  for (const { inner: x } of xmlAll(xml, 'item')) {
    const t = ts(xmlText(x, 'pubDate')), title = plain(plain(xmlText(x, 'title')), 140), link = xmlText(x, 'link').trim();
    const cats = xmlAll(x, 'category').map((c) => plain(c.inner.replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, '$1'), 60));
    if (!t || !title || !/^https?:\/\//.test(link) || SKIP.test(title) || AD.test(title) || cats.some((c) => PAID.test(c))) continue;
    if (now - t > days * 86400e3 || t > now + 3600e3) continue;
    out.push({
      id: `${id}:${link.replace(/^https?:\/\/[^/]+\//, '').replace(/[?#].*/, '').slice(-80)}`,
      kind: 'news', source: id, title, detail: who, t, severity: 0, basis: 'observed', url: link,
      expires: t + (days + 1) * 86400e3, props: {},
    });
  }
  return out.sort((a, b) => b.t - a.t);
}

export default FEEDS.map(([id, url, who, min]) => defineAdapter({
  id,
  intervalMs: min * 60e3,
  async poll(ctx: AdapterContext) {
    ctx.setEvents(parseNews(await ctx.text(url), id, who).slice(0, 30));
  },
}));
