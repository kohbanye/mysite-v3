This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

The site serves Noto Sans JP and Noto Sans Mono from the installed Fontsource packages.

## Writing notes

In Codex, run `$write-blog-post` with a topic, outline, or draft. The [skill](.agents/skills/write-blog-post/SKILL.md) creates or updates an MDX file in `content/notes/` and checks the article and index locally.

Each note appears at `/notes/<slug>`. Its frontmatter supplies the title, description, date, and tags used on the site, in the RSS feed at `/notes/feed.xml`, and in the social preview. Next.js generates the article’s share image at `/notes/<slug>/opengraph-image`. The preview uses a bundled [Noto Sans JP font](assets/og/OFL.txt) adapted from the [Google Fonts source](https://github.com/google/fonts/tree/main/ofl/notosansjp).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
