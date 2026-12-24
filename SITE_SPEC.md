# Personal Website Specification & Design Blueprint (`SITE_SPEC.md`)

> **Status:** Final v2 — Implemented  
> **Owner:** Yiran Kou (寇依然) · Pen Names: Kou Xiaoming (寇小明) / Ming Chenxi (鸣晨喜)  
> **Primary Goal:** An English-first personal online presence showcasing **Web Fiction Writing** (primary), **AI-Assisted Tools & Mini-Games on GitHub** (secondary), **Unpublished Impasto Digital Paintings (`厚涂`)** (tertiary), and a lightweight **Off the Page / Snapshots** filmstrip (Option A).

---

## 1. Confirmed Rules & Conventions

1. **Language Policy:** All UI text, bios, synopses, excerpts, and image captions are in **English**, with Chinese retained in parentheses for key cultural/literary/art terms and original titles (e.g., `Web Fiction (网文)`, `Impasto (厚涂)`, `Metafiction (元小说)`).
2. **User-Authored Image Captions:** Every image whose filename was manually written by the user is translated into natural English and rendered directly beneath the image (and in the lightbox viewer).
3. **AI-Generated Excerpt Illustrations:** Each of the three novel excerpts is paired with an editorial illustration inspired by the excerpt. Every AI-generated illustration is explicitly labeled `AI-generated illustration` beside/below the image in English.
   - High-res generated plates can be placed in `assets/ai-illustrations/`:
     - `perfect-sunset-excerpt.jpg`
     - `black-backpack-excerpt.jpg`
     - `tanner-crowley-excerpt.jpg`
   - Built-in bespoke painterly SVG illustrations render automatically as an immediate fallback until the JPG files are saved into that folder.
4. **Casual Photos (Option A):** Rendered as a restrained, scrollable horizontal filmstrip (`Off the Page`) above the footer so they add warmth without diluting the Writing or Digital Art sections.

---

## 2. Visual System ("Warm Editorial Studio")

- **Palette:** Archival paper `#FAF8F4`, white cards `#FFFFFF`, gallery mat `#F2EDE4`, deep ink `#1F1D1A`, warm graphite `#5E584F`, seal terracotta `#A84432`, slate ink `#2B4257`.
- **Typography:** `Newsreader` (editorial serif headings & excerpts), `Plus Jakarta Sans` (body copy), `JetBrains Mono` (metadata & GitHub tags), `Noto Serif SC` (CJK fallback for parenthetical Chinese).

---

## 3. File Map

```text
/Users/mac/Desktop/个人页面/
├── index.html                  # Main single-page website
├── css/styles.css              # Warm Editorial Studio stylesheet + Lightbox + Filmstrip
├── js/data.js                  # Single source of truth for all content, translations & links
├── js/main.js                  # Renderer, Lightbox, Excerpt tabs/toggles, Filmstrip controls
├── SITE_SPEC.md                # This specification
├── assets/ai-illustrations/    # Optional drop-in folder for high-res AI excerpt illustrations
├── 作者和作品信息/               # Source writing docs, cover, and writing-life photos
├── github信息/                  # Source GitHub details and project interface screenshots
├── 板绘（均未在社交平台展示）/    # 4 unpublished digital impasto paintings (1968×1968)
└── 更多信息/                    # Personal info and casual snapshot photos
```
