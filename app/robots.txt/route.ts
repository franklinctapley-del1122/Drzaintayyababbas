export function GET() {
  const body = "# Robots and AI crawler policy for Dr. Zain Tayyab Abbas\n# Content Signals describe the publisher's stated preferences for automated use.\n# search: indexing and search results\n# ai-input: retrieval, grounding and real-time AI answers\n# ai-train: model training and fine-tuning\n\nUser-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=no\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: ClaudeBot\nDisallow: /\n\nUser-agent: Claude-SearchBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Google-Extended\nDisallow: /\n\nUser-agent: bingbot\nAllow: /\n\nUser-agent: CCBot\nDisallow: /\n\nUser-agent: Amazonbot\nDisallow: /\n\nSitemap: https://drzaintayyab.com/sitemap.xml\n";
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
