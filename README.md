# ProITBridge Success Stories

Astro site with one server route for the enquiry form. Needs Node 22.23 or newer.

## Edit

- Headings, paragraphs, figures and links: `src/components/`, one file per section
- Placements, companies, learner stories, reviews and questions: `src/data/content.ts`
- Placement photos: `src/assets/learners/`. Company logos: `src/assets/employers/` (a wrong file name stops the build). Other images: `src/assets/page/`
- Speed of the moving rows: the `--t` seconds in `Employers.astro` and `Reviews.astro`. Time between placement cards: `2000` in `src/scripts/main.ts`
- Colours and layout: `src/styles/page.css`

## Preview

    npm install
    npm run dev

## Deploy

The build is self-contained: the server needs only Node and the `dist` folder.

    npm ci
    npm run build
    ENQUIRY_WEBHOOK_URL=https://... HOST=127.0.0.1 PORT=4321 TRUST_PROXY=1 node dist/server/entry.mjs

Run it under systemd or pm2, with nginx in front (`deploy-nginx.conf.example`). Or use Docker:

    docker build -t success-stories .
    docker run -d --restart unless-stopped -p 127.0.0.1:4321:4321 -e ENQUIRY_WEBHOOK_URL=https://... -e TRUST_PROXY=1 success-stories

To serve the page under a path such as `proitbridge.com/success-stories`, build with `BASE_PATH=/success-stories`
and proxy that path to the server without removing it.

## Settings

| Variable | When | Use |
| --- | --- | --- |
| `ENQUIRY_WEBHOOK_URL` | run | Receives each enquiry as JSON: `name`, `email`, `phone`, `background` (may be empty), `page`, `submittedAt`. Without it the form tells visitors the request was not sent. |
| `TRUST_PROXY` | run | `1` only behind a proxy that sets `X-Real-IP`. The form allows 5 enquiries per address in 10 minutes. |
| `HOST`, `PORT` | run | Listening address. |
| `SITE_URL`, `BASE_PATH` | build | Canonical address and path. |
