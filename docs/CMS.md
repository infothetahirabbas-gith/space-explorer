# CMS and Backend
25 admin modules at /admin/, honest read-only until DATABASE_URL + auth.
Models: users, authors, articles, celestial objects, planetary systems, missions, agencies, astronauts, spacecraft, discoveries, research papers, sources, observations, telescopes, timeline events, media, relationships, AI conversations/citations, space data, bookmarks, learning paths. Schema: db/schema.sql. Prisma mapping follows the same table names.
Workflow design: draft, review, publish, unpublish, archive, scheduled publishing, revision history, media library with alt text and licence, SEO fields, canonical controls, internal linking, related content, citation management, RBAC (admin/editor/author/reviewer/reader).
Redis documented for caching space-data feeds and rate limiting when feeds activate. CI/CD: GitHub to Vercel; error monitoring, logging and backups to configure with providers, documented not faked.
