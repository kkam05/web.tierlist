# Tier List

A drag-and-drop tier list builder built with SvelteKit 5, TypeScript, and Tailwind CSS.

![Tier List preview](static/preview.png)

## Features

- **Batch image upload** — drag files onto the upload zone or click to browse; accepts JPEG, PNG, GIF, WebP and SVG up to 10 MB each
- **Drag & drop** — move images from the pool onto any tier row using the native HTML5 drag-and-drop API
- **Reorder between tiers** — images already placed in a tier can be dragged to any other tier or back to the pool
- **Editable tier labels** — click any tier label (S / A / B …) to rename it inline; confirm with Enter or blur
- **Add / remove tiers** — add new rows or delete existing ones (images return to the pool)
- **Remove individual images** — hover an image and click the × badge to delete it entirely
- **Clear all** — reset the board and pool in one click
- **Visual feedback** — drop-zone highlight, ghost image while dragging, spinner during file processing

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [SvelteKit](https://kit.svelte.dev) 2 with Svelte 5 Runes |
| Language | TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com) v4 (Vite plugin) |
| Drag & drop | Native HTML5 API |

## Project structure

```
src/
├── lib/
│   ├── client/
│   │   ├── types.ts              # Shared TypeScript interfaces
│   │   ├── state.svelte.ts       # Reactive tier + pool state (Runes)
│   │   ├── dragdrop.svelte.ts    # Drag-and-drop handlers
│   │   └── utils.ts              # File validation & FileReader helpers
│   └── components/
│       ├── TierListContainer.svelte   # Page shell, header actions
│       ├── TierRow.svelte             # Single tier row with drop zone
│       ├── ImagePool.svelte           # Unranked images drop zone
│       ├── ImageUpload.svelte         # File input / drag-onto-page upload
│       └── DraggableImage.svelte      # Individual draggable image tile
└── routes/
    ├── +layout.svelte
    ├── layout.css                # Tailwind import + base reset
    └── +page.svelte
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Usage

1. **Upload images** — drag image files onto the upload zone at the bottom, or click it to open a file picker. All valid images land in the **Image Pool**.
2. **Rank images** — drag any image from the pool and drop it onto a tier row.
3. **Re-rank** — drag an image that's already in a tier to a different tier, or back to the pool.
4. **Edit a label** — click the coloured label cell (e.g. **S**) to type a new name, then press Enter.
5. **Add a tier** — click **+ Add Tier** in the header.
6. **Remove a tier** — click the trash icon on the right of any row; its images return to the pool.
7. **Delete an image** — hover over it and click the **×** badge.
8. **Reset** — click **Clear All** to wipe the board and pool.
