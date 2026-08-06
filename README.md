# Purav Maloo — Personal Portfolio

Cloud engineer portfolio built from the [beautiful-react-tailwind-portfolio](https://github.com/machadop1407/beautiful-react-tailwind-portfolio) template.

## Features

- Featured projects (Sensitii, automation, IoT, cloud reliability)
- Blog with a **standard write-up template** on every post:
  - Overview
  - Cloud services used
  - Security controls
  - Architecture flow
  - Metrics chart
  - Screenshot slot
  - Lessons learned
- Light/dark theme, responsive layout
- Deployed on Vercel

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Blog scaffolding

Posts live in `src/data/blogPosts.js`. Regenerate scaffolds with:

```bash
node scripts/generate-blog-posts.mjs
```

Add screenshots under `public/blog/` and set `screenshot.src` on each post.
