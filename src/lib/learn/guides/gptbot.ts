import type { Article } from "@/lib/learn/articles";

const BLOCK_GPTBOT = `# Block OpenAI training, stay in ChatGPT search
User-agent: GPTBot
Disallow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: *
Allow: /`;

const ALLOW_GPTBOT = `# Allow every OpenAI robot (and everyone else)
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: *
Allow: /
Disallow: /admin/`;

const LOG_GREP = `# Count GPTBot visits in an Nginx or Apache access log
grep -c "GPTBot" /var/log/nginx/access.log

# See the IP address and page of the last 20 GPTBot visits
grep "GPTBot" /var/log/nginx/access.log | awk '{print $1, $7}' | tail -20`;

export const article: Article = {
  slug: "gptbot",
  title: "GPTBot user agent and robots.txt: how to block or allow OpenAI’s crawler",
  metaTitle: "GPTBot User Agent and robots.txt: Block or Allow OpenAI Bot",
  description:
    "The GPTBot user agent, what OpenAI's crawler does, and copy paste robots.txt rules to block or allow it without leaving ChatGPT.",
  keywords: ["GPTBot robots.txt", "GPTBot user agent", "GPTBot user agent string", "block GPTBot", "what is GPTBot"],
  published: "2026-12-03",
  updated: "2026-12-03",
  answer:
    "GPTBot is OpenAI’s crawler that collects public web pages that may be used to train its AI models. You block it by adding “User-agent: GPTBot” and “Disallow: /” to your robots.txt file. Blocking it does not take you out of ChatGPT search, because ChatGPT search uses a different robot, OAI-SearchBot.",
  keyPoints: [
    "GPTBot collects pages for training OpenAI’s models. It is not the robot that shows your site in ChatGPT search.",
    "OAI-SearchBot finds and links pages for ChatGPT search; ChatGPT-User opens a page when a ChatGPT user asks it to.",
    "In robots.txt you only write the short name: “User-agent: GPTBot”. The long user agent string is what appears in your server logs.",
    "OpenAI says the version number in the user agent string can change, so match on the word “GPTBot”, not the full string.",
    "Anyone can fake a user agent. To be sure a visit is really GPTBot, check its IP address against OpenAI’s published list.",
  ],
  sections: [
    {
      id: "what-is-gptbot",
      heading: "What is GPTBot?",
      paragraphs: [
        "GPTBot is the web crawler (robot) OpenAI uses to collect publicly available pages that may be used to train its AI models. It reads your robots.txt file before it visits, and OpenAI says it follows the rules you set there.",
        "OpenAI runs more than one robot, and each one does a different job. Blocking one does not block the others, so it helps to know which is which before you change anything.",
      ],
      table: {
        head: ["Robot", "What it does", "If you block it"],
        rows: [
          ["GPTBot", "Collects pages that may be used to train OpenAI’s models", "Your pages are not used for future training. ChatGPT search is not affected."],
          ["OAI-SearchBot", "Finds and links pages for ChatGPT search answers", "ChatGPT search may not show or link your pages."],
          ["ChatGPT-User", "Opens a page when a ChatGPT user asks it to (for example, pastes your link)", "ChatGPT can’t read your page when a user asks about it."],
        ],
      },
    },
    {
      id: "user-agent",
      heading: "What is the full GPTBot user agent string?",
      paragraphs: [
        "These are the full user agent strings OpenAI documents for its three robots. You will see them in your server logs. OpenAI notes that the version numbers (such as GPTBot/1.4) may change, so check its official crawler page before you rely on an exact string.",
        "In robots.txt you never write the full string. You only write the short name after “User-agent:”, for example “User-agent: GPTBot”.",
      ],
      table: {
        head: ["Robot", "Full user agent string (as documented by OpenAI)"],
        rows: [
          ["GPTBot", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.4; +https://openai.com/gptbot"],
          ["OAI-SearchBot", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36; compatible; OAI-SearchBot/1.4; +https://openai.com/searchbot"],
          ["ChatGPT-User", "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot"],
        ],
      },
    },
    {
      id: "block",
      heading: "How do you block GPTBot in robots.txt? (copy-paste)",
      paragraphs: [
        "This file asks GPTBot to stay out of your whole site while keeping OAI-SearchBot and every other robot allowed. Copy it into the robots.txt file at the root of your website (yoursite.com/robots.txt). Leave a blank line between groups.",
      ],
      code: BLOCK_GPTBOT,
      bullets: [
        "To block GPTBot from one folder only, use “Disallow: /courses/” (or your folder) instead of “Disallow: /”.",
        "Test the finished file in our free [robots.txt tester](/tools/robots-txt-tester): GPTBot should be blocked and OAI-SearchBot allowed.",
      ],
    },
    {
      id: "allow",
      heading: "How do you allow GPTBot? (copy-paste)",
      paragraphs: [
        "If you have no robots.txt at all, every robot is allowed by default. If you want to say it clearly, or you are removing an old block, use a file like this one. Delete any older “User-agent: GPTBot” group with “Disallow: /”, because a robot follows the group that names it and ignores the “*” group.",
      ],
      code: ALLOW_GPTBOT,
      bullets: [
        "Then [check AI bot access](/tools/ai-crawler-checker) for your domain to confirm GPTBot, OAI-SearchBot and the other AI robots are allowed.",
        "Firewalls and security plugins (Cloudflare, Wordfence and others) can block AI robots even when robots.txt allows them. Check those settings too.",
      ],
    },
    {
      id: "logs",
      heading: "How do you see GPTBot in your server logs?",
      paragraphs: [
        "Every visit is written to your web server’s access log with its user agent string. Search the log for the word “GPTBot”. On a Linux server with Nginx or Apache, commands like these show how often it visits and which pages it reads (your log file path may differ; many hosting panels also let you download the raw log).",
      ],
      code: LOG_GREP,
    },
    {
      id: "verify",
      heading: "How do you check a visit really came from OpenAI?",
      paragraphs: [
        "A user agent is just text, so any scraper can pretend to be GPTBot. To be sure, compare the visitor’s IP address with the lists OpenAI publishes for each robot. If the IP address is not in the list, the visit did not come from OpenAI.",
      ],
      bullets: [
        "GPTBot: openai.com/gptbot.json",
        "OAI-SearchBot: openai.com/searchbot.json",
        "ChatGPT-User: openai.com/chatgpt-user.json",
      ],
    },
    {
      id: "should-you-block",
      heading: "Should you block GPTBot?",
      paragraphs: [
        "It is a business choice, and both answers are fair. Blocking GPTBot asks OpenAI not to use your pages for future training, which some businesses want for original writing, photos or paid content. It does not remove you from ChatGPT search, as long as OAI-SearchBot stays allowed.",
        "If you want AI assistants to know your business well, many owners leave GPTBot allowed. Either way, keep OAI-SearchBot allowed if you want ChatGPT search to show and link your pages. For every other AI robot, see our guide to [robots.txt for AI crawlers](/learn/robots-txt-for-ai-crawlers).",
      ],
    },
  ],
  faqs: [
    { q: "What is the GPTBot user agent string?", a: "OpenAI documents it as “Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.4; +https://openai.com/gptbot”. The version number can change. In robots.txt you only write “User-agent: GPTBot”." },
    { q: "Does blocking GPTBot stop ChatGPT search?", a: "No. GPTBot is only for training. ChatGPT search uses OAI-SearchBot, so if you keep OAI-SearchBot allowed, ChatGPT search can still show and link your pages." },
    { q: "How do I see GPTBot in my server logs?", a: "Search your web server’s access log for the word “GPTBot”, for example with grep on Linux or by downloading the log from your hosting panel. Then check the visitor’s IP address against openai.com/gptbot.json to make sure it is really OpenAI." },
    { q: "Does blocking GPTBot remove content OpenAI already collected?", a: "No. robots.txt only controls future visits. It does not remove pages that were collected before you added the rule." },
    { q: "Will blocking GPTBot hurt my Google rankings?", a: "No. Google uses its own robot, Googlebot, which follows its own rules in robots.txt. A rule for GPTBot does not affect Googlebot." },
  ],
  related: ["robots-txt-for-ai-crawlers", "how-to-rank-on-chatgpt", "llms-txt-guide"],
  cta: { label: "Check AI bot access free", href: "/tools/ai-crawler-checker" },
  sources: [
    { label: "OpenAI: Overview of OpenAI crawlers", url: "https://developers.openai.com/api/docs/bots" },
    { label: "IETF RFC 9309: Robots Exclusion Protocol", url: "https://datatracker.ietf.org/doc/html/rfc9309" },
  ],
};
