// [2026-12-27 06:34 PM Johnny Chu - Chu Hoàng Anh] D2A-P0-3 — one traffic vocabulary (8 classes) for every collector; pure, no I/O, no PII in the result.
//   A class other than `unknown` needs a rule that matched. A crawler name in the user agent is only a claim: `verification` (published IP range or
//   reverse DNS, checked by the caller) raises it to `verified`; a failed check turns it into `unknown` (spoofed). The result never carries the
//   user agent, the IP or the path, so it can be counted and stored as an aggregate.
//   Lists start from open-hub includes/class-open-hub-seo.php:26-27 (AI_TRAIN_BOTS / AI_ANSWER_BOTS); keep them in step (docs/DISCOVERY-TO-ADOPTION-AUDIT.md).

export const TRAFFIC_CLASSES = Object.freeze([
  'human', 'search_crawler', 'ai_search_crawler', 'ai_user_retrieval', 'training_crawler', 'agent_api', 'internal_ci', 'unknown',
]);

export const CONFIDENCE = Object.freeze(['verified', 'claimed', 'heuristic', 'none']);

/** Named crawlers: token found in the user agent (case-insensitive) → class + how the operator publishes verification. */
export const CRAWLERS = Object.freeze([
  // AI answer / search crawlers (allowed by robots.txt)
  { token: 'OAI-SearchBot', class: 'ai_search_crawler', operator: 'OpenAI', verify: 'ip-ranges:openai-searchbot' },
  { token: 'Claude-SearchBot', class: 'ai_search_crawler', operator: 'Anthropic', verify: 'ip-ranges:anthropic' },
  { token: 'PerplexityBot', class: 'ai_search_crawler', operator: 'Perplexity', verify: 'ip-ranges:perplexitybot' },
  // AI fetches started by a person in a chat
  { token: 'ChatGPT-User', class: 'ai_user_retrieval', operator: 'OpenAI', verify: 'ip-ranges:chatgpt-user' },
  { token: 'Claude-User', class: 'ai_user_retrieval', operator: 'Anthropic', verify: 'ip-ranges:anthropic' },
  { token: 'Perplexity-User', class: 'ai_user_retrieval', operator: 'Perplexity', verify: 'ip-ranges:perplexity-user' },
  { token: 'MistralAI-User', class: 'ai_user_retrieval', operator: 'Mistral', verify: 'none-published' },
  // training crawlers (disallowed by robots.txt)
  { token: 'GPTBot', class: 'training_crawler', operator: 'OpenAI', verify: 'ip-ranges:gptbot' },
  { token: 'ClaudeBot', class: 'training_crawler', operator: 'Anthropic', verify: 'ip-ranges:anthropic' },
  { token: 'anthropic-ai', class: 'training_crawler', operator: 'Anthropic', verify: 'ip-ranges:anthropic' },
  { token: 'CCBot', class: 'training_crawler', operator: 'Common Crawl', verify: 'rdns:crawl.commoncrawl.org' },
  { token: 'Bytespider', class: 'training_crawler', operator: 'ByteDance', verify: 'none-published' },
  { token: 'meta-externalagent', class: 'training_crawler', operator: 'Meta', verify: 'none-published' },
  { token: 'Amazonbot', class: 'training_crawler', operator: 'Amazon', verify: 'rdns:crawl.amazonbot.amazon' },
  // search engines
  { token: 'Googlebot', class: 'search_crawler', operator: 'Google', verify: 'rdns:googlebot.com|google.com' },
  { token: 'bingbot', class: 'search_crawler', operator: 'Microsoft', verify: 'rdns:search.msn.com' },
  { token: 'Baiduspider', class: 'search_crawler', operator: 'Baidu', verify: 'rdns:baidu.com|baidu.jp' },
  { token: 'Sogou', class: 'search_crawler', operator: 'Sogou', verify: 'rdns:sogou.com' },
  { token: '360Spider', class: 'search_crawler', operator: 'Qihoo 360', verify: 'none-published' },
  { token: 'YandexBot', class: 'search_crawler', operator: 'Yandex', verify: 'rdns:yandex.ru|yandex.net|yandex.com' },
  { token: 'DuckDuckBot', class: 'search_crawler', operator: 'DuckDuckGo', verify: 'ip-ranges:duckduckbot' },
  { token: 'Applebot', class: 'search_crawler', operator: 'Apple', verify: 'rdns:applebot.apple.com' },
]);

/** Our own automation (sync jobs, CI, growth collectors). */
export const INTERNAL_AGENTS = Object.freeze(['tracking-open-library/', 'opensilk-growth', 'bizcity-platform/', 'GitHub-Hookshot']);

/** HTTP clients with no browser: a call from them to an agent API route is counted as agent_api (heuristic). */
const HTTP_CLIENTS = /\b(curl|wget|python-requests|python-httpx|aiohttp|node-fetch|undici|axios|okhttp|go-http-client|libwww-perl|java\/|httpie|postmanruntime)\b/i;
const BROWSER = /^Mozilla\/5\.0 \(/;
const BOTISH = /(bot|crawl|spider|slurp|fetch|scrap|preview|monitor|headless)/i;
const AGENT_ROUTE = /^\/wp-json\/bizcity-library\/v1\/(agent|neuralese)\b|^\/(llms\.txt|.*\.md)$/;

/**
 * Classify one request. Input: { userAgent, path?, internal?, verification? } where `verification` is
 * `true` (IP range / reverse DNS matched), `false` (checked, did not match) or undefined (not checked).
 * Output: { class, confidence, rule, operator? } — never the user agent, IP or path.
 */
export function classifyRequest({ userAgent = '', path = '', internal = false, verification } = {}) {
  const ua = String(userAgent ?? '');
  if (internal || INTERNAL_AGENTS.some((t) => ua.includes(t))) return { class: 'internal_ci', confidence: internal ? 'verified' : 'claimed', rule: 'internal' };
  const low = ua.toLowerCase();
  const crawler = CRAWLERS.find((c) => low.includes(c.token.toLowerCase()));
  if (crawler) {
    if (verification === false) return { class: 'unknown', confidence: 'none', rule: `spoofed:${crawler.token}`, operator: crawler.operator };
    return { class: crawler.class, confidence: verification === true ? 'verified' : 'claimed', rule: `ua:${crawler.token}`, operator: crawler.operator };
  }
  if (!ua.trim()) return { class: 'unknown', confidence: 'none', rule: 'empty-ua' };
  if (HTTP_CLIENTS.test(ua)) return AGENT_ROUTE.test(path)
    ? { class: 'agent_api', confidence: 'heuristic', rule: 'http-client-on-agent-route' }
    : { class: 'unknown', confidence: 'none', rule: 'http-client' };
  if (BROWSER.test(ua) && !BOTISH.test(ua)) return { class: 'human', confidence: 'heuristic', rule: 'browser-ua' };
  return { class: 'unknown', confidence: 'none', rule: 'unmatched' };
}

/** Aggregate classified requests into counts per class × confidence. Input items are classifyRequest results. */
export function aggregate(results) {
  const out = Object.fromEntries(TRAFFIC_CLASSES.map((c) => [c, { total: 0, verified: 0, claimed: 0, heuristic: 0, none: 0 }]));
  for (const r of results) {
    const row = out[TRAFFIC_CLASSES.includes(r.class) ? r.class : 'unknown'];
    row.total += 1;
    row[CONFIDENCE.includes(r.confidence) ? r.confidence : 'none'] += 1;
  }
  return out;
}
