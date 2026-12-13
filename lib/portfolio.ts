/**
 * The portfolio's curated layer: products, highlights, builds, research and
 * links. Reviewed in source control, because every line is a public claim.
 * Long-form detail lives in content/*.json (case studies) and posts.
 */

export const profile = {
  name: 'Nayan Kanaparthi',
  location: 'New York',
  email: 'nk4286@nyu.edu',
  links: {
    github: 'https://github.com/NayanKanaparthi',
    linkedin: 'https://www.linkedin.com/in/nayan-kanaparthi/',
    x: 'https://x.com/NayanKanaparthi',
    youtube: 'https://www.youtube.com/@llnayanll/videos',
  },
}

export interface Product {
  slug: string
  name: string
  tagline: string
  summary: string
  status: string
  figure?: { value: string; label: string }
  href: string
  repo?: string
  image: string
  caption: string
  facts: { value: string; label: string }[]
  accent: string
}

export const products: Product[] = [
  {
    slug: 'aigis',
    name: 'AIGIS',
    tagline: 'Governance your AI coding agent can’t skip.',
    summary:
      'Turns OWASP, NIST, ISO 42001, the EU AI Act and MITRE ATLAS into rules a coding agent follows while it builds, then checks the result. Works in Claude Code, Codex, Cursor, Copilot and Windsurf.',
    status: 'Open source',
    // master_profile L1072; npm + PyPI checked 2026-12-08.
    figure: { value: '10,000+', label: 'downloads on npm and PyPI' },
    href: '/aigis',
    repo: 'https://github.com/NayanKanaparthi/aigis',
    image: '/portfolio/aigis.webp',
    caption: 'From the AIGIS site. The agent writes the code, AIGIS writes the attack, and the merge waits until it passes.',
    facts: [
      { value: '10,000+', label: 'downloads on npm and PyPI' },
      { value: '5', label: 'coding tools: Claude Code, Codex, Cursor, Copilot and Windsurf' },
    ],
    accent: '#2F6BFF',
  },
  {
    slug: 'orivra',
    name: 'Orivra',
    tagline: 'Help your AI find what matters.',
    summary:
      'Helps AI agents navigate large information spaces: find the right information, understand what happened and why, and bring back evidence you can check. MailWeave, for Gmail, is the first product.',
    status: 'Public beta',
    figure: { value: 'Sep 2026', label: 'MailWeave public beta' },
    href: '/orivra',
    repo: 'https://github.com/NayanKanaparthi/Orivra',
    image: '/portfolio/orivra.webp',
    caption: 'The Orivra site. A question goes in, the agent follows the trail, and the answer comes back with the evidence that supports it.',
    facts: [{ value: 'MailWeave', label: 'the first product, for Gmail. In public beta since September 2026.' }],
    accent: '#E8572A',
  },
  {
    slug: 'diorama',
    name: 'Diorama',
    tagline: 'A team of AI agents that markets my work.',
    summary:
      'Eighteen named agent roles across strategy, writing, review, design, film, outreach, engineering and platform. A planner splits each goal, cheap models draft in parallel, one judge picks, code checks every fact, a reviewer agent signs off, and nothing goes out without my signed click. It learns my preferences without retraining.',
    status: 'Running',
    href: '/diorama',
    image: '/diorama/office.webp',
    caption: 'The Diorama office, replaying a real working day from the team’s log at double speed.',
    facts: [
      { value: 'Live office', label: 'a pixel office that replays every move from the team’s log.' },
      { value: 'Your click', label: 'the only thing that ships a post. The agents never post or send.' },
    ],
    accent: '#F2B705',
  },
]

export interface Highlight {
  lead: string
  body: string
  href?: string
  size: 'lead' | 'wide' | 'small'
  figure?: string
}

export const highlights: Highlight[] = [
  {
    size: 'lead',
    lead: 'An AI product taken from early idea to production at a global Fortune 500 company.',
    body: 'Avis Budget Group, AI Solutions and Enablement, June to December 2026.',
    href: '/work/avis-global-procurement-ai',
  },
  {
    size: 'wide',
    lead: 'An AI-native entrepreneurship ecosystem at NYU.',
    body: 'At NYU Stern’s Berkley Center for Entrepreneurship: an AI assistant for founders built to a production standard, the Discover, Build and Launch kits for the AI Build Lab for Founders, a study of how AI-native startups get built across 18 case studies, and Leverage, the Center’s newsletter.',
    href: '/work/berkley-ai-native-ecosystem',
  },
  {
    size: 'small',
    figure: '10,000+',
    lead: 'Guardrails coding agents can’t skip',
    body: 'AIGIS, open-source governance for AI coding agents, downloaded on npm and PyPI.',
    href: '/aigis',
  },
  {
    size: 'small',
    lead: 'Agents that show their evidence',
    body: 'Orivra helps AI agents find the right information and bring back evidence you can check. MailWeave, for Gmail, is in public beta.',
    href: '/orivra',
  },
  {
    size: 'small',
    lead: 'AI that first-time users can actually use',
    body: 'Prompt cards and a finance benchmarking tool for small-business owners new to AI, in NYU Stern’s Goldman Sachs Black in Business program.',
    href: '/work/goldman-bib-ai-adoption',
  },
  {
    size: 'small',
    lead: 'Research on the economics of AI',
    body: 'Two SSRN papers, on the AI infrastructure boom and on AI agents in organizations. One is listed as an SSRN Recent Top Paper.',
    href: '/research',
  },
]

export interface Build {
  kind: string
  title: string
  summary: string
  context: string
  year: string
  figure?: string
  href: string
  external?: boolean
  tags: string[]
}

export const builds: Build[] = [
  {
    kind: 'Multi-agent system',
    title: 'Diorama',
    summary:
      'A team of AI agents that markets my own work. A planner splits each goal, cheap helper models draft, one judge picks, code checks every fact, a reviewer agent signs off, and nothing goes out without my signed click. It learns my preferences from feedback without retraining, and a live pixel office replays every move.',
    context: 'Personal project',
    year: '2026',
    href: '/diorama',
    tags: ['Multi-agent', 'LangGraph', 'Memory', 'Evals'],
  },
  {
    kind: 'Claude plugins',
    title: 'Founder kits for the AI Build Lab',
    summary:
      'Discover, Build and Launch: Claude plugin kits that walk founders from a problem worth solving to a shipped product, built for the Berkley Center’s AI Build Lab for Founders.',
    context: 'Berkley Center for Entrepreneurship',
    year: '2026',
    href: '/work/berkley-ai-native-ecosystem',
    tags: ['Claude plugins', 'Agents', 'Founders'],
  },
  {
    kind: 'Assistant',
    title: 'Berkley Center AI assistant',
    summary:
      'A citation-first assistant for founders, engineered to a production standard with hybrid retrieval, reranking and a semantic cache. Deployment is pending university IT review.',
    context: 'Berkley Center for Entrepreneurship',
    year: '2026',
    figure: '558 backend tests',
    href: '/work/berkley-rag-production-hardening',
    tags: ['RAG', 'FastAPI', 'Evals'],
  },
  {
    kind: 'Toolkit',
    title: 'nstack',
    summary: 'My Claude setup: the skills and plugins I use to plan, build, check and ship my work. New ones land as I build them.',
    context: 'Open source',
    year: '2026',
    href: 'https://github.com/NayanKanaparthi/nstack',
    external: true,
    tags: ['Claude skills', 'Plugins', 'Workflow'],
  },
  {
    kind: 'Research agent',
    title: 'DeepScout',
    summary: 'A search-grounded browser research agent running on two fine-tuned 3B models small enough to serve cheaply.',
    context: 'Mistral AI Worldwide Hackathon',
    year: '2026',
    figure: '6 → 1.7 GB',
    href: '/blogs/deepscout-building-a-search-grounded-ai-browser-agent-with-fine-tuned-3b-models',
    tags: ['Fine-tuning', 'Quantization', 'Agents'],
  },
  {
    kind: 'Hackathon',
    title: 'Anticipate',
    summary: 'Predictive urban safety from live street video, built in 24 hours with a team of four.',
    context: 'NVIDIA Spark Hack NYC',
    year: '2026',
    figure: '1.1 s clip to risk score',
    href: '/work/anticipate-predictive-urban-safety',
    tags: ['V-JEPA 2', 'Edge AI', 'Real time'],
  },
  {
    kind: 'FinTech',
    title: 'OnePledge',
    summary: 'Catches a loan pledged to two banks without either bank revealing its loan book.',
    context: 'NYU FinTech, team project',
    year: '2026',
    href: 'https://github.com/NayanKanaparthi/One-Pledge',
    external: true,
    tags: ['Privacy', 'Finance', 'Cryptography'],
  },
  {
    kind: 'Model research',
    title: 'ADHD-attention LLM',
    summary: 'Three ways of loosening attention in Qwen 2.5 to test whether it makes a model more creative. It did not, and the write-up shows why.',
    context: 'Independent study',
    year: '2026',
    href: 'https://github.com/NayanKanaparthi/adhd-attention-llm',
    external: true,
    tags: ['Interpretability', 'Research'],
  },
  {
    kind: 'Claude skill',
    title: 'Venture Assessor',
    summary: 'A Claude skill for evidence-first startup idea evaluation: market research, competitor mapping, beachhead sizing and validation design.',
    context: 'Open source',
    year: '2026',
    href: 'https://github.com/NayanKanaparthi/venture-assessor-skill',
    external: true,
    tags: ['Claude skill', 'Strategy'],
  },
]

export interface ResearchItem {
  title: string
  venue: string
  year: string
  summary: string
  href: string
}

export const research: ResearchItem[] = [
  {
    title: 'Reflexive Demand in the AI Infrastructure Boom',
    venue: 'SSRN, listed as a Recent Top Paper',
    year: '2025',
    summary:
      'Is the AI buildout real demand or a vendor-financed loop? A financial read of capex, backlogs and credit across Nvidia, Oracle, Microsoft, Amazon and Google.',
    href: 'https://papers.ssrn.com/abstract=5694302',
  },
  {
    title: 'The Adoption and Human Systems Layer',
    venue: 'SSRN, New York University',
    year: '2026',
    summary: 'AI agents as members of an organization: why adoption is a behavioral problem with a technology part, and what managers can do about it.',
    href: 'https://ssrn.com/abstract=6404938',
  },
  {
    title: 'How AI-native startups get built',
    venue: 'Berkley Center for Entrepreneurship, in progress',
    year: '2026',
    summary: 'Eighteen case studies, twelve that worked and six matched failures, each fact-checked by a separate verifier before it counts.',
    href: '/research',
  },
]

/** Writing published elsewhere. Add Substack issues here when it launches. */
export const elsewhereWriting = [
  {
    title: 'Entrepreneurship in the Age of Agents, Part I',
    venue: 'LinkedIn',
    date: '2026-09-26',
    href: 'https://www.linkedin.com/in/nayan-kanaparthi/recent-activity/all/',
  },
  {
    title: 'I tried to give an LLM ADHD',
    venue: 'GitHub',
    date: '2026-05-25',
    href: 'https://github.com/NayanKanaparthi/adhd-attention-llm',
  },
]
