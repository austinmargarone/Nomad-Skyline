# Adding Content to Project Nomad Skyline

## Adding a Journal Post

1. Create a new `.mdx` file in `/content/journal/`
2. Name it with a URL-friendly slug e.g. `solar-install.mdx`
3. Add frontmatter at the top:

```mdx
---
title: "Your Post Title"
date: "2025-07-15"
tag: "Electrical"
tagColor: "#4A5E3A"
excerpt: "Short description shown on the journal listing page."
readTime: "5 min"
---

Your content goes here. Write in plain markdown.

## Subheadings work like this

Regular paragraphs, **bold text**, *italic text* all work naturally.
```

**Tag colors:**
- Acquisition: `#4A5E3A`
- Mechanical: `#C0472B`
- Electrical: `#4A5E3A`
- Paperwork: `#D4820A`
- Build: `#C8B49A`

---

## Adding Photos to a Post

1. Drop your photos into `/public/images/journal/`
2. In your MDX file, use the PhotoGrid component:

```mdx
<PhotoGrid photos={[
  { src: "/images/journal/my-photo.jpg", alt: "Description", caption: "Caption shown on hover" },
  { src: "/images/journal/my-photo-2.jpg", alt: "Description", caption: "Another caption" },
]} />
```

Use `columns={3}` for a 3-column grid (default is 2).

---

## Adding a YouTube Video to a Post

1. Upload your video to YouTube
2. Copy just the video ID from the URL
   - URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
   - ID: `dQw4w9WgXcQ`
3. In your MDX file:

```mdx
<YouTubeEmbed videoId="dQw4w9WgXcQ" title="Day 1: Picking Up the Nomad" />
```

---

## Adding Photos to the Gallery Page

Edit `/app/gallery/page.tsx` and add to the `photos` array:

```ts
{ label: "Solar Install", date: "Jul 2025", category: "Electrical", desc: "200W panel going on the roof.", bg: "#1A2010", src: "/images/gallery/solar-install.jpg" },
```

Drop the actual image in `/public/images/gallery/`.

---

## Deploying Updates

```bash
git add .
git commit -m "Add new post: solar install"
git push
```

Vercel picks it up automatically within ~60 seconds.
