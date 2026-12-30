# Pratyush Shah · Portfolio

Next.js App Router, TypeScript and Tailwind CSS. The home page is pre-rendered. All assets are local and the only interactive client component handles project video playback.

## Run locally

Use Node 22.12+ or Node 24 and npm. From this directory run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. No environment variables or API keys are needed.

## Edit content

| File | Contents |
| --- | --- |
| constants/profile.ts | Name, role, availability, introduction, bio, education, skills, location, email, social URLs, resume and page metadata |
| constants/projects.ts | Project order, technologies, problem, solution, poster, video, repository and live URLs |
| constants/experience.ts | Company, dates, title and contributions |
| constants/labels.ts | Navigation, headings and action labels |
| app/globals.css | Theme colors, fonts and responsive typography |
| public/ | Resume, posters, wave, fonts, license and sample walkthrough |

Copy a project object and change its name to add a new project. Omit repo, live or video when unavailable. Use unique project names. Set availability to an empty string to hide the status.

## Replace the walkthrough

The sample is an illustrated explanation. For an actual demo, place a compressed H.264 MP4 in public/videos/ and change the video field in constants/projects.ts. For example:

```ts
video: {
  src: "/videos/local-ai-demo.mp4",
  button: "Play demo",
  description: "Local AI screen recording",
  // captions: "/videos/local-ai.en.vtt",
},
```

A direct HTTPS video URL also works. For long videos, use a host with byte-range support. Use a 16:9 WebP or SVG poster. With JavaScript disabled the play link opens the file directly. The resume currently includes a personal phone number and the previous portfolio URL. Review the PDF before publishing publicly.

## Verify

```sh
npm run typecheck
npm run build
npm run preview
```

The build creates out/. Stop preview before running the optional tests, which start their own server on port 4173.

```sh
npx playwright install chromium firefox webkit
npm test
```

The tests cover 13 widths, project expansion, repository links and deferred media requests. To inspect performance, run the production preview, disable the browser cache, throttle the network in DevTools, reload and check the Network panel. The MP4 should only download after playback is requested.

## GitHub

If you cloned the bundle, remove its local remote with `git remote remove origin`. If you extracted a ZIP, run `git init -b main`, `git add .`, and `git commit -m "Initial portfolio"` instead. With the GitHub CLI signed into your own account, create a fresh private repository:

```sh
gh repo create portfolio-next --private --source=. --remote=origin --push
```

## Hosting

Use the project root as the build directory. For Cloudflare Pages, build with `npm run build` and publish `out`. For Vercel, import the repository with the Next.js preset. The static export requires no backend runtime. Rebuild after editing the constants. Preview the resume, email link and video before sharing the URL.

Space Grotesk is distributed under the license in public/OFL.txt.
