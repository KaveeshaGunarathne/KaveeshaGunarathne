# Kaveesha Gunarathne · Portfolio

A single-page portfolio for a Computer Science undergraduate at SLIIT. It highlights project contributions, technical skills and contact information.

## Local development

Use Node.js 22.13+ (an LTS release is recommended) and npm. The site uses React, TypeScript, Vite, Tailwind CSS, Lucide React, ESLint and self-hosted Inter.

```sh
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

`npm run build` type-checks the source and writes the static site to `dist/`. The preview command serves that build locally.

## Customise the site

- Edit the colour, typography and spacing variables in `src/styles/globals.css`. For a full accent update, also update the favicon fill in `public/favicon.svg`.
- Edit the biography, education and email in `src/data/profile.ts`. Add full `https://` URLs to the optional `github` and `linkedin` fields to show both links.
- Add an approved, public-safe PDF to `public/resume/` and set `resume` in `src/data/profile.ts` to its URL, such as `/resume/kaveesha-gunarathne.pdf`. Treat anything in `public/` as publicly accessible once hosted.
- Add or reorder entries in `src/data/projects.ts`. Give each project a unique slug in `id`. The optional `repository`, `demo` and `documentation` fields accept verified URLs.
- Put genuine project screenshots in `public/images/projects/`. Use compressed WebP or AVIF where practical. Add entries to a project's optional `images` array with `src` (such as `/images/projects/eventpulse-grafana.webp`), descriptive `alt` text, and the actual pixel `width` and `height`.
- Edit skill groups in `src/data/skills.ts` and change page and sharing metadata in `index.html`.

## Deploy to Vercel after approval

1. Review the profile, links and any files in `public/` for publication.
2. Push the repository to your Git provider and import it as a new Vercel project.
3. Select the Vite preset and an LTS Node.js version supported by the project. Use `npm run build` as the build command and `dist` as the output directory.
4. Choose `kaveesha-gunarathne` as the project name if available and verify the assigned URL. Add a custom domain later from the Vercel project's Domains settings.
5. Once the public URL is known, add an absolute `og:url` in `index.html` and redeploy.
