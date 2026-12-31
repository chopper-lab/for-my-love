import type { SiteContentConfig } from "@/lib/types";

/**
 * ============================================================================
 *  YOUR WEBSITE CONTENT — EDIT THIS FILE!
 * ============================================================================
 *
 *  Everything on the site is controlled from this single file. There is no
 *  in-browser editor — just edit the text between the quotes ("...") below and
 *  save. If `npm run dev` is running, the browser updates automatically.
 *
 *  PHOTOS:
 *    1. Copy her photo files into the folder:  public/photos/
 *    2. Write their path starting with /photos/ , for example:
 *         src: "/photos/her-smile.jpg",
 *       (Simple filenames work best: lowercase letters, numbers, dashes — e.g.
 *        `our-trip.jpg` instead of `IMG 2026 (1).jpg`. External https:// image
 *        URLs also work.)
 *
 *  ADD / REMOVE ITEMS:
 *    To add a photo, memory, deed, envelope, or promise: copy one `{ ... },`
 *    block inside its [ ... ] list, paste it, and change the text. Don't forget
 *    the comma between blocks! To remove one, delete its `{ ... },` block.
 *    You never need to write `id` — IDs are handled automatically.
 *
 *  MAGIC WORDS you can put inside any text:
 *    {herName}   -> replaced with herName below
 *    {hisName}   -> replaced with hisName below
 *    {year}      -> replaced with targetYear (2027)
 *    {prevYear}  -> replaced with targetYear - 1 (2026)
 *
 *  LINE BREAKS & PARAGRAPHS:
 *    - Letter: each string in letter.paragraphs is one paragraph (add/remove
 *      strings in the list for more/fewer paragraphs; blank lines also work).
 *    - Open-when letters, sealNote, finaleMessage, and secretMessage: type \n
 *      for a line break and \n\n for a blank line between paragraphs.
 * ============================================================================
 */

export const siteContent: SiteContentConfig = {
  // ── 1. NAMES & YEAR ────────────────────────────────────────────────────────
  herName: "Zoya",
  hisName: "Kamran",
  monogram: "K & Z",
  targetYear: 2027,

  // ── 2. WAX-SEAL ENVELOPE INTRO (the screen she sees first) ──────────────────
  introTitle:
    "Before the year turns over, Zoya, I wanted to thank you for turning our friendship into the greatest love of my life — and welcome our next year together.",
  introSubtitle:
    "A few memories, promises, and little surprises from Kamran — made with all my heart, just for you.",
  heroEyebrow: "A love story, continued",
  heroTitleTop: "My favourite part of every year is",
  heroSubtitle:
    "From the first pictures you sent to every moment by your side, you make ordinary days feel like the best ones.",
  heroPhotos: [
    // Order: [0] = large middle polaroid, [1] = top-left polaroid, [2] = bottom-right polaroid
    {
      src: "/photos/standing-together.jpg",
      caption: "my favourite picture of us",
    },
    {
      src: "/photos/her-eyes.jpg",
      caption: "those eyes get me every time",
    },
    {
      src: "/photos/holding-hands.jpg",
      caption: "my favourite hand to hold",
    },
  ],

  // ── 4. LOVE LETTER BEFORE MIDNIGHT ─────────────────────────────────────────
  letter: {
    heading: "A letter before midnight",
    subheading: "For the girl who turned {prevYear} into the best year of my life.",
    salutation: "My dearest Zoya,",
    paragraphs: [
      "It feels almost unreal looking back at where {prevYear} started. When January began, we were just friends — laughing, sending random updates, and somehow I still remember those very first pictures you ever sent me. Back then we had no idea that everything between us was about to change forever. And then February 25 came, and suddenly my whole world shifted. Every laugh sounded sweeter, every picture hit a little harder, and the friend I already loved having around became the love of my life.",
      "I still can't believe how deeply I've fallen for you since that day. It's in everything you are — those ridiculously beautiful eyes I could honestly get lost in for hours, your fit check videos that make my whole day, and the way even grabbing drinks together turns into hours of talking without either of us wanting to leave. Celebrating your birthday on April 23 was one of my favourite days of the whole year — just getting to remind you how lucky the world is to have you, and how impossibly lucky I am that you're mine. (Even if I still have to share you with Bubs, my biggest competition.)",
      "If I'm being completely honest with you, the hardest part of {prevYear} was every single moment I had to miss you. Especially whenever you went to Kuwait on your vacations. People don't talk enough about how loud the quiet gets when your favourite person is miles away. I'd catch myself checking my phone just hoping to see your name pop up, smiling at old pictures of you with the sunset behind you, and counting down the days until you were back where you belong. Distance never once made me love you less — if anything, every mile only showed me how completely my heart is tied to yours.",
      "Thank you for every piece of yourself you gave me this year. Thank you for choosing me after February 25, for staying beside me through the easy days and the heavy ones, and for turning a regular year into a chapter I'll keep close for the rest of my life. Loving you hasn't just been easy, {herName} — it's been the best thing I've ever done.",
      "So as {prevYear} closes its final page and {year} begins, I don't just want to wish you a happy new year. I want to promise you that I'm stepping into {year} holding on to you just as tightly as ever. I can't wait for our first anniversary on February 25, for your next birthday on April 23, for more hours-long drinks, more fit checks, every hello after a trip away, and all the ordinary days in between that feel extraordinary simply because I get to love you through them.",
      "Happy New Year, {herName}. You are my favourite part of {prevYear}, the sweetest thing I'm carrying into {year}, and the person I miss the second you're out of sight. I love you more than this whole page could ever fit.",
    ],
    signature: "Deeply and forever yours,",
    signerName: "Your Kamran",
    postscript:
      "P.S. Don't scroll away too fast — I tucked a few surprises, our favourite memories, and little letters into this page just for you.",
    sealNote:
      "One more secret before you scroll… I think part of my heart already knew you were special back when you sent those very first pictures, long before February 25. If I get one wish for {year}, it's simple: more time holding your hand, fewer sunsets wishing you were back from Kuwait, and a lifetime of getting lost in those eyes. You're my home, Zoya — even if Bubs thinks he was there first.",
  },

  // ── 5. PHOTO GALLERY ───────────────────────────────────────────────────────
  galleryHeading: "Zoya, in every frame",
  gallerySubheading:
    "My favourite views from {prevYear} — from the first pictures you sent to every moment we shared. Tap any frame to look closer, or leave it a little heart.",
  gallery: [
    {
      src: "/photos/first-pic.jpg",
      caption: "the first pictures you ever sent me",
      category: "Zoya",
    },
    {
      src: "/photos/her-eyes.jpg",
      caption: "those beautiful eyes — honestly unfair",
      category: "Zoya",
    },
    {
      src: "/photos/holding-hands.jpg",
      caption: "my favourite hand to hold",
      category: "Us",
    },
    {
      src: "/photos/ustog.jpg",
      caption: "right where I belong, next to you",
      category: "Us",
    },
    {
      src: "/photos/drinks-date.jpg",
      caption: "drinks that somehow took us hours to finish",
      category: "Us",
    },
    {
      src: "/photos/her-sunset.jpg",
      caption: "even the sunset couldn't outshine you",
      category: "Zoya",
    },
    {
      src: "/photos/bubs.jpg",
      caption: "Bubs — officially my biggest competition",
      category: "Little things",
    },
    {
      src: "/photos/fit-check.mp4",
      caption: "my favourite fit check ever",
      category: "Little things",
    },
  ],

  // ── 6. THINGS WE DID THROUGH 2026 (timeline) ───────────────────────────────
  memoriesHeading: "Our story through {prevYear}",
  memoriesSubheading:
    "From friends sending first pictures to hopelessly in love by December — a little scrapbook of the year you became mine.",
  memories: [
    {
      dateLabel: "Before Feb 25 · {prevYear}",
      title: "The first pictures you sent",
      location: "Where it all quietly started",
      story:
        "We were just friends back then, and I still smile thinking about the very first pictures you ever sent me. I had no idea that this girl on my screen was about to become my entire world.",
      src: "/photos/first-pic.jpg",
      tag: "First pictures",
    },
    {
      dateLabel: "February 25, {prevYear}",
      title: "The day everything changed",
      location: "Friends before, yours after",
      story:
        "Everything shifted after February 25. Holding your hand stopped feeling like a coincidence and started feeling like home — the moment you went from my friend to the person my whole heart chose.",
      src: "/photos/holding-hands.jpg",
      tag: "Feb 25",
    },
    {
      dateLabel: "One of my favourite dates",
      title: "Drinks that took hours to finish",
      location: "Way more talking than sipping",
      story:
        "We literally just got drinks, and somehow they took us hours to finish. That's what being with you does to time — I never want a single second with you to end.",
      src: "/photos/drinks-date.jpg",
      tag: "Hours with you",
    },
    {
      dateLabel: "April 23, {prevYear}",
      title: "Celebrating you & those eyes",
      location: "Your birthday",
      story:
        "My favourite day of the year — celebrating the girl with the most beautiful eyes I've ever seen. Every look from you still makes me forget whatever I was about to say.",
      src: "/photos/her-eyes.jpg",
      tag: "April 23",
    },
    {
      dateLabel: "Ongoing rivalry · {prevYear}",
      title: "Bubs, my biggest competition",
      location: "Fighting for second place",
      story:
        "Every relationship has its challenges, and mine is named Bubs. Somehow this soft toy stays right beside you 24/7 — I'll allow it, mostly because he keeps you cozy when I can't.",
      src: "/photos/bubs.jpg",
      tag: "Bubs",
    },
    {
      dateLabel: "Favourite clip",
      title: "Your fit check video",
      location: "My personal fashion show",
      story:
        "You giving me a fit check and somehow making me fall in love with you all over again in a few seconds. I could replay that clip forever and still smile like the first time.",
      src: "/photos/fit-check.mp4",
      tag: "Fit check",
    },
    {
      dateLabel: "Vacation days · {prevYear}",
      title: "Missing you under every sunset",
      location: "Whenever you're away in Kuwait",
      story:
        "Every time you go to Kuwait on vacation, the days slow down and I miss you twice as hard. Looking at this sunset picture of you only makes me count down the hours until you're back.",
      src: "/photos/her-sunset.jpg",
      tag: "Missing you",
    },
    {
      dateLabel: "December 31, {prevYear}",
      title: "Standing together into {year}",
      location: "From {prevYear} to forever",
      story:
        "Out of every single picture we have, us standing side by side is still where I belong. Thank you for turning {prevYear} into the best year of my life, {herName}.",
      src: "/photos/standing-together.jpg",
      tag: "Us",
    },
  ],

  // ── 7. LITTLE NUMBERS STRIP (4 animated counters above the timeline) ───────
  stats: [
    {
      value: 310,
      suffix: "",
      label: "days since February 25",
      note: "and I've fallen harder for you every single one",
    },
    {
      value: 10,
      suffix: "+",
      label: "months of calling you mine",
      note: "from friends to the love of my life",
    },
    {
      value: 100,
      suffix: "%",
      label: "of my heart belongs to you",
      note: "even when you're all the way in Kuwait",
    },
    {
      value: 1,
      suffix: "",
      label: "biggest competition",
      note: "still you, Bubs (I'm watching you)",
    },
  ],

  // ── 8. THINGS I'VE DONE (list she stamps "APPROVED ♥") ─────────────────────
  deedsHeading: "Things I've done through {prevYear}",
  deedsSubheading:
    "A little report of how deeply I loved you this year. Tap each one to stamp it with your seal of approval.",
  deeds: [
    {
      text: "Kept smiling at the very first pictures you ever sent",
      detail: "Never got over how pretty you are — not even once.",
    },
    {
      text: "Took the leap with you on February 25",
      detail: "Easily the best decision I made all year.",
    },
    {
      text: "Turned simple drinks into hours-long memories",
      detail: "Because leaving you too soon has never been my strong suit.",
    },
    {
      text: "Made April 23 all about celebrating you",
      detail: "Because the girl with those eyes deserves the whole world every year.",
    },
    {
      text: "Tolerated Bubs as my biggest competition",
      detail: "Even when he gets all the hugs while I'm busy missing you.",
    },
    {
      text: "Hyped up every single fit check",
      detail: "10/10 every time, no notes.",
    },
    {
      text: "Missed you loudly whenever you went to Kuwait",
      detail: "Counted every day and stared at your photos until you were back.",
    },
    {
      text: "Fell deeper in love with you every month",
      detail: "From friends before February 25 to my whole heart by December.",
    },
  ],

  // ── 9. "OPEN WHEN…" ENVELOPES ──────────────────────────────────────────────
  // "Open when…" is printed automatically before each `label` on the envelope.
  openWhenHeading: "Little letters for later",
  openWhenSubheading:
    "Eight envelopes from me to you for {year}. Open whichever one your heart needs, whenever you need it.",
  openWhenNotes: [
    {
      label: "you're in Kuwait and I miss you",
      message:
        "My love,\n\nIf you're reading this while you're in Kuwait on vacation, I just want you to know one thing right away: I miss you. Probably a lot more than I'm even admitting out loud right now.\n\nEverything gets a little quieter when you leave. I catch myself staring at your photos, replaying your fit check video, and waiting for your messages to light up my screen.\n\nEnjoy every second of your vacation, hug Bubs for me (begrudgingly), stay safe, and take tons of pictures — just never forget that back here, {hisName} is thinking of you, smiling at those eyes, and counting down until you're back right beside me.\n\nCome back to me soon, {herName}. Distance has never once stood a chance against how much I love youuuuuu!!!!.",
    },
    {
      label: "you miss me",
      message:
        "Hey love,\n\nClose your eyes for a second and take a slow breath. Imagine I'm right there beside you, holding your hand and refusing to let go until you smile.\n\nI'm never really far from you — not in my thoughts, not in my heart. Text me, call me, or send me a random picture or fit check even if you have nothing important to say. Hearing from you turns my whole day around in two seconds.\n\nI miss you right back. Alwayssss.",
    },
    {
      label: "you want to remember February 25",
      message:
        "Remember how we were just friends before February 25 11:43 ?\n\nSometimes I stop and smile at how everything changed so quietly and then all at once. One shift turned a friendship I cherished — and a boy who was already grinning at the first pictures you sent — into a love I didn't even know my heart was capable of holding.\n\nIf I could go back to February 25 and live it all over again, I wouldn't change a single thing. Here's to holding your hand ever since, our favourite plot twist,i rember eachh and every thingg.",
    },
    {
      label: "it's your birthday (April 23)",
      message:
        "Happy Birthday, my dearest {herName}!\n\nApril 23 isn't just another date on the calendar to me anymore — it's the day the world got the girl who stole my entire heart (and has the most breathtaking eyes I've ever seen).\n\nThank you for your kindness, your laugh, your stubbornness, your softness, and every tiny detail that makes you so completely you. I hope this year brings you everything you've quietly wished for — and I hope I get to stand right next to you, cheering the loudest, while it all comes true.\n\nI'm so proud of you, and I'm so endlessly grateful you're mine. Happy birthday, loveeee.",
    },
    {
      label: "it's midnight on New Year's",
      message:
        "HAPPY NEW YEAR, {herName}!\n\nIf I'm right next to you right now, lock your phone and look at me — I want to spend the first minute of {year} looking straight into those eyes.\n\nAnd if we're miles apart tonight, close your eyes for a second and know that you are the very first person on my mind as the clock hits twelve. Leaving {prevYear} with you in my heart and stepping into {year} still calling you mine is the only gift I ever wanted.\n\nHere's to another year of us. I love you into {year} and far beyond it.",
    },
    {
      label: "you need a smile",
      message:
        "Emergency smile kit for Zoya, opening right now:\n\n1. You are officially the cutest person on this planet — and your fit check videos are all the proof anyone needs.\n2. Bubs may think he's winning right now, but I'm still officially your #1 fan (and your biggest competition's biggest rival).\n3. Remember when we got drinks that somehow took us hours to finish? I'd happily lose another three hours just sitting across from you.\n\nGive me one tiny smile right now. Yeah, that one. That's my favourite view in the world.",
    },
    {
      label: "today is a hard day",
      message:
        "Hey, breathe for me.\n\nYou don't have to act okay today, and you don't have to carry everything by yourself. Bad days feel loud and endless while you're in them, but they pass — and through every single one, I'm still right here standing beside you.\n\nDrink some water, grab Bubs, rest those pretty eyes, and let me hold some of that weight for you. Whether you want to vent for an hour or sit quietly until you feel lighter, I've got you. You and me are a team, always.",
    },
    {
      label: "you forget how loved you are",
      message:
        "Let me make this as simple and honest as I know how:\n\nI love you on the days you're glowing like a sunset, and I love you on the days you feel tired and quiet. I love you when we're stretching drinks into hours together, and I love you just as fiercely when you're away on vacation in Kuwait and all I have is your voice through a screen.\n\nLoving you isn't a phase or a lucky mood — it's the truest part of who I am now. Whenever your head tells you otherwise, come back here and read this until you remember how deeply {hisName} loves you.",
    },
  ],

  // ── 10. PROMISES FOR NEXT YEAR (all displayed openly as cards) ─────────────
  promisesHeading: "Wishes & promises for {year}",
  promisesSubheading:
    "Promises I'm making to you as we step into {year} — and a little night sky below for a wish of your own.",
  promises: [
    {
      title: "Our first February 25",
      text: "To celebrate one whole year since everything changed — and to never stop being grateful you chose me.",
    },
    {
      title: "An unforgettable April 23",
      text: "To make your birthday in {year} feel just as bright, warm, and deeply loved as you make my life feel.",
    },
    {
      title: "More drinks that take hours",
      text: "More slow hangouts where time disappears and neither of us wants to finish the last sip because we're too busy laughing.",
    },
    {
      title: "Always waiting through the miles",
      text: "Whether you're standing right beside me or away in Kuwait on vacation, I promise to stay close and count down until you're back.",
    },
    {
      title: "Front-row seat to every fit check",
      text: "And an endless camera roll of your sunsets, your smiles, and those eyes I'll never stop staring at.",
    },
    {
      title: "Friendly truce with Bubs",
      text: "I promise to only be a little jealous when you're hugging my biggest competition instead of me.",
    },
    {
      title: "Gentleness on hard days",
      text: "When life gets heavy, I promise to be your safe place, — holding your hand through every single one.",
    },
    {
      title: "Loving you louder in {year}",
      text: "To show you in words, in patience, and in effort just how deeply in love with you I am, i will fight lessss tooo pakka pinky promise.",
    },
  ],

  // ── 11. MAKE A WISH SKY (where she writes & releases her own wish) ─────────
  wishHeading: "Make a wish for {year}",
  wishSubheading:
    "Type a wish for our new year below — or hold it quietly in your heart — and release it into the night sky.",
  wishConfirmation: "Your wish is in the sky now, Zoya. Let's make it come true together.",

  // ── 12. MIDNIGHT FINALE + SECRET 5-HEART LETTER ─────────────────────────────
  finaleTitle: "Happy New Year, {herName}.",
  finaleSubtitle: "Wherever midnight finds you, I hope it finds you smiling — and knowing how loved you are.",
  finaleMessage:
    "In case I don't say it nearly enough:\n\nThank you for February 25. Thank you for turning a friendship into the sweetest love of my life. Thank you for being worth every single day I spend missing you when you're away.\n\nHere's to {year} — to us, to more hours-long drinks, and to loving you even deeper than I did in {prevYear}.",

  // Unlocked only after she finds all 5 tiny hidden hearts on the page:
  secretMessageTitle: "You found all five little hearts",
  secretMessage:
    "…just like you quietly stole mine after February 25.\n\nFor the record: from those very first pictures to standing side by side today, I don't think there's a version of me that isn't completely in love with you anymore. Even when you're miles away in Kuwait, even when I'm losing attention to Bubs, it's still you — always you.\n\nHappy New Year, {herName}. All my love, forever and always.\n\n— {hisName} ♥",
};