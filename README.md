# soWHAT LAB Website

Static official website for `sowhatlab.com`, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Static Build

```bash
npm run generate:images
npm run build
```

The static export is emitted to `out/`.

## Deploy To Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Use the default build command: `npm run build`.
4. Keep the output directory as `out` if Vercel asks for it.
5. Add the custom domain `sowhatlab.com` in Vercel Project Settings.
6. Point DNS records to Vercel as instructed in the domain panel.

## Update Content

Editable site content lives in:

- `src/data/tracks.ts`
- `src/data/programs.ts`
- `src/data/team.ts`
- `src/data/members.ts`
- `src/data/mentors.ts`
- `src/data/outcomes.ts`
- `src/data/nav.ts`

Replace placeholder form and social links in `components/JoinSection.tsx` and `src/data/nav.ts`.

## Brand Assets

Source assets are stored in `public/brand/`.
Generated decorative images are stored in `public/generated/`.

Important page text is rendered as HTML/CSS, not embedded in images.
