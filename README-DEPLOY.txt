Parléo — static build (demo / mirror)
=====================================
Upload the CONTENTS of this folder to any static host (GitHub Pages, Netlify drop, Cloudflare Pages).

Limits of a static host (read before promising anything):
- The real app runs serverless functions: /api/login, /api/session, /api/progress, /api/page.
  On a static host those return 404, so: no sign-in, no saved progress, no login gate.
- Pages render and the design is complete; the app runs as a signed-out visitor.
- Audio (/audio/*) and videos (/video/*) are excluded from this folder to stay small; they live on the Vercel deployment.

Total size: ~20 MB.
