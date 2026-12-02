# Yi Sheng Siow

My portfolio: Software I've built or contributed to, and Experiences along the way.
Astro + Sveltia CMS, hosted on GitHub Pages at https://siowyisheng.github.io/. Same stack and look as [the blog](https://github.com/siowyisheng/blog).

## Adding a Project

Open `/admin/` on any device, sign in with a GitHub fine-grained personal access token
(Contents: read & write, this repo only), pick **Software** or **Experiences**, fill it in, and press Publish.
The commit to `main` triggers a deploy. Tick **Draft** to save a Project without showing it to visitors.

- **Image** is optional. Without an image or Trailer, the card shows a tile with the Project's title.
- **Trailer** is optional: an MP4, silent, 21 seconds or less. It plays muted on loop while the card is on screen.
- A card opens a page only if the Project has a **Write-up** or **Role Detail** (Software) or a **Detail** (Experience).

Projects are plain markdown in `src/content/software/` and `src/content/experiences/`.

## Develop

```sh
npm install
npm run dev      # drafts are visible in dev
npm run build    # builds the site into dist/
```

See `CONTEXT.md` for the project's vocabulary.
