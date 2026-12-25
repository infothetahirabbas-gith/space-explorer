# Architecture
Next.js App Router + React + TypeScript + Tailwind, static generation for all content routes, client islands for explorers, AI retrieval, search, quiz, calculators, APOD.
Content: structured data in src/lib (data.ts planets, topics.json, data2.json missions/agencies/glossary/articles/learn/timeline/discoveries), registry in content.ts.
Search: local index now; Meilisearch/OpenSearch + pgvector RAG documented for scale. AI: retrieval with citations until AI_PROVIDER_API_KEY; keys server-side only.
3D: canvas solar explorer with not-to-scale disclosure and no WebGL dependency (lightweight fallback by design); Three.js/R3F documented as progressive enhancement, never blocking content.
Integrations evaluated: NASA APOD (live, DEMO_KEY rate-limited), NASA Image Library, Exoplanet Archive, JPL SSD, ESA archives, Minor Planet Center, SIMBAD, VizieR. Each needs licensing/rate-limit verification, caching, timestamps, graceful failure before claiming live.
Performance targets (labelled targets, not guarantees): LCP 2.5s, INP 200ms, CLS 0.1. WCAG 2.2 AA target.
Security: env secrets, RBAC design, server validation, rate limiting and audit logs documented for CMS activation. Privacy: guest local storage only at launch.
Monetisation architecture documented only; sponsored content must be labelled; nothing fake live.
