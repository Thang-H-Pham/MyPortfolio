# Thang Pham · Portfolio

The new version of my portfolio: Computer Science student at Wentworth Institute of Technology, looking for a Summer 2027 software engineering internship or co-op.

Built with [Next.js](https://nextjs.org) and hosted on [Vercel](https://vercel.com). The first version (plain HTML, CSS and JavaScript) is at [Thang-H-Pham/thangpham](https://github.com/Thang-H-Pham/thangpham).

## Where things are

| What | File |
| :--- | :--- |
| Name, bio, links, experience, education, skills, certifications | `src/resources/content.tsx` |
| Look (colors, theme), pages on/off, home page sections | `src/resources/once-ui.config.ts` |
| Project pages | `src/app/work/projects/*.mdx` |
| Blog posts (blog is off until there are posts) | `src/app/blog/posts/*.mdx` |
| Images and resume | `public/` |

## Run it locally

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy

Vercel deploys automatically on every push to `main`.

## Credits

Based on the [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) template by [Once UI](https://once-ui.com), used under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Changed from the original: my own content, images, colors and home page layout. See `LICENSE`.
