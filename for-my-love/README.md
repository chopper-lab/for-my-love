<!-- # For My Love — A New Year's Gift Website -->

A warm, romantic New Year's Eve website to wish **Happy New Year** to your love — with her photos, everything you did and experienced together through **2026**, a love letter before midnight, letters she can open anytime, promises for **2027**, and a midnight fireworks finale.

**All text and photos are edited in one file in the code: `data/contenttttt.ts`.** There is no in-browser editor — what you write in that file is exactly what she sees.

---

## 1. How to open it

Open a terminal (PowerShell) in this folder (`for-my-love`).

**Just unzipped this on a computer (or no `node_modules` folder inside)?** Run `npm install` once first to install dependencies, then `npm run dev`:

```powershell
npm install   # only needed the first time (or after moving/unzipping the project)
npm run dev
```

(If you already have it running with `npm run dev`, you don't need `npm install` — dependencies are already installed.)

Then open **http://localhost:3000** in your browser.

> If `npm` isn't recognized in a new terminal window, close and reopen PowerShell (Node.js was added to your user PATH during setup). If it still isn't found, run:
> `$env:Path = "$env:LOCALAPPDATA\Programs\nodejs;$env:Path"` and then `npm run dev`.

---

## 2. Edit her name, your name & all the words

Open **`data/contenttttt.ts`** in any text editor (Notepad, VS Code, etc.).

The file is organized into numbered sections with comments explaining every field:

1. **Names & Year** — `herName` (used in the big hero title and wherever `{herName}` appears), `hisName`, `monogram` (top bar & footer), `targetYear` (`2027` — the countdown counts down to midnight on Jan 1 of this year).
2. **Intro screen** — `introTitle` and `introSubtitle` on the wax-seal envelope she opens first.
3. **Hero** — `heroEyebrow`, `heroTitleTop`, `heroSubtitle`, and `heroPhotos` (the 3 polaroids at the top).
4. **Love letter** — `letter.heading`, `letter.paragraphs` (each string in the list is one paragraph), `letter.signature`, `letter.signerName`, `letter.postscript`, and `letter.sealNote` (the hidden note revealed when she presses the wax seal).
5. **Photo gallery** — `gallery` photos, captions, and categories.
6. **Things we did through 2026** — `memories` timeline items (date, title, location, story, photo, tag).
7. **Little numbers strip** — `stats` animated counters.
8. **Things I've done** — `deeds` list that she stamps "APPROVED ♥".
9. **"Open when…" envelopes** — `openWhenNotes` (`label` goes after "Open when…", `message` is the letter inside).
10. **Promises for next year** — `promises` cards. **All promises are displayed openly as cards** (there is no card drawing/selection).
11. **Make a wish sky** — `wishHeading`, `wishSubheading`, `wishConfirmation`.
12. **Midnight finale & secret letter** — `finaleTitle`, `finaleSubtitle`, `finaleMessage`, and the `secretMessage` unlocked by finding all 5 hidden hearts.

### Magic words you can put in any text
- `{herName}` → replaced with `herName`
- `{hisName}` → replaced with `hisName`
- `{year}` → replaced with `targetYear` (2027)
- `{prevYear}` → replaced with `targetYear - 1` (2026)

### Adding or removing items (photos, memories, deeds, envelopes, promises)
- **Add:** copy one `{ ... },` block inside its `[ ... ]` list, paste it right below, and edit the text. Keep the comma between blocks.
- **Remove:** delete its `{ ... },` block.
- You never need to write an `id` — IDs are created automatically.

### Line breaks
- In `letter.paragraphs`: add one `"..."` string per paragraph (separate list items).
- In `openWhenNotes` `message`, `letter.sealNote`, `finaleMessage`, and `secretMessage`: use `\n` for a line break and `\n\n` for a blank line.

> **Tip:** Save `data/contenttttt.ts` while `npm run dev` is running and the browser refreshes itself automatically. If you accidentally delete a quote or comma and the page shows an error, undo (`Ctrl + Z`) and save again.

---

## 3. Put YOUR photos of her in

The included photos in `public/photos/` are romantic **placeholder** photos (holding hands, sunsets, coffee dates, sparklers) so the site looks lovely out of the box. Swap them for real photos before showing her!

1. Copy her photo files into **`public/photos/`**.
   - Use simple filenames: lowercase letters, numbers, and dashes — e.g. `her-smile.jpg` or `beach-trip-2026.jpg` (avoid spaces and parentheses like `IMG 2026 (1).jpg`, or rename them after copying).
2. In `data/contenttttt.ts`, set `src` to `"/photos/your-file-name.jpg"`, for example:
   ```ts
   {
     src: "/photos/her-smile.jpg",
   caption: "my favourite smile in the world",
     category: "Us",
   },
   ```
3. Save — that's it. External `https://...` image URLs also work if you ever want to use one.

---

## 4. Show it to her

Because everything comes from `data/contenttttt.ts` and `public/photos/`, **every device that opens your site sees the exact same photos and words.**

### On her phone on the same home Wi-Fi
1. Run `npm run dev -- -H 0.0.0.0` (or plain `npm run dev` — Next listens on your network by default; check the `Network:` URL it prints).
2. Find your computer's local IP: run `ipconfig` and look for `IPv4 Address` (e.g. `192.168.1.23`).
3. On the same Wi-Fi, she opens `http://192.168.1.23:3000` on her phone.
   *(If Windows Firewall asks to allow Node.js on private networks, click Allow.)*

### On the public internet (so she can open it anywhere)
1. Make sure `data/contenttttt.ts` and `public/photos/` are finished on your computer.
2. Run `npm run build` to confirm it builds cleanly.
3. Push the folder to a GitHub repository and import it into **Vercel** (free, easiest with Next.js), or deploy with your favourite Node host. Because your photos live in `public/photos/` and your words in `data/contenttttt.ts`, they deploy together with the site automatically — no database needed.

---

## 5. Little surprises built in for her

- **Wax-seal envelope intro** that unlocks a soft, self-playing music-box waltz (or she can open quietly). A **Music on/off** button floats at the bottom-right.
- **Live countdown to midnight** on January 1, 2027 — and when midnight arrives while the page is open, fireworks go off automatically!
- **Love letter with a wax seal** she can press to reveal one more secret note.
- **Photo gallery** with category filters (automatically hidden if all photos share one category), full-screen lightbox (arrow keys / Escape supported), and little hearts she can leave on photos.
- **2026 scrapbook timeline**, animated stats counters, and a **"Things I've done"** ledger she can stamp "APPROVED ♥" (with a celebratory surprise when she stamps them all).
- **"Open when…" envelopes** with letters for hard days, missing you, midnight, and more.
- **Promises shown openly as cards**, plus a **"Make a wish"** night sky where her wishes float up as glowing lanterns and stay twinkling on the page.
- **Midnight fireworks finale** — press the button (or press it repeatedly!) for golden and heart-shaped fireworks.
- **5 hidden little hearts** tucked around the page (near the hero collage, letter, gallery, memories, and wish sky). Finding all 5 unlocks a **secret love letter**. The tiny `♥ x/5` counter is in the footer.

Her likes, opened envelopes, stamps, wishes, letter seal, and found hearts are remembered in **her own browser's localStorage**, so the page remembers her little interactions when she comes back. (You can clear her browser's site data if you ever want to reset her progress before showing her.)

---

## 6. Helpful commands

```powershell
npm run dev      # Start local development server (http://localhost:3000)
npm run build    # Build for production (run before deploying)
npm start        # Run the production build locally
npm run lint     # Check code quality
```
