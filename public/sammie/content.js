// Everything Sammie reads lives in this file.
// Anything still in [square brackets] is a blank to fill in.
//
// Each day:
//   date     sets the weekday and date on the page
//   photo    file name in the R2 folder, "day1.jpg" (leave "" and the emoji shows instead)
//   ratio    "width / height" if the photo shouldn't be square (optional)
//   video    a short square clip that loops silently in the polaroid (optional)
//   more     two extra photos, shown as small polaroids underneath (optional)
//   title    replaces the weekday, for a second page on the same date (optional)
//   emoji    stands in until there's a photo
//   stats    [["Kisses", "0"], ...]
//   caption  handwritten on the polaroid (optional)
//   text     a sentence under the polaroid (optional)

window.CONTENT = {
  // Photos and videos live in the R2 bucket "sammie", outside this repo
  media: "https://pub-8bc80eb9da41493991f25728882ca01e.r2.dev/b38e684eb9c372a8/",

  // Loops in the background from her first touch
  music: "bgm.mp3",

  cover: {
    title: "Sammie Wrapped 2026",
    sub: "(just one week)",
    hint: "Swipe or tap to read on",
  },

  days: [
    {
      date: "2026-12-22",
      photo: "day1.jpg",
      emoji: "🍟",
      stats: [
        ["Hands held", "0.23 seconds"],
        ["Hugs", "1"],
        ["Kisses", "0"],
        ["Threats to jump out of my car", "1"],
      ],
    },
    {
      date: "2026-12-23",
      photo: "day2.jpg",
      emoji: "🎱",
      stats: [
        ["Games lost", "1"],
        ["Kids high-fived", "1"],
        ["Times I caught myself smiling", "7"],
      ],
    },
    {
      date: "2026-12-23",
      title: "That night",
      photo: "day2-night.jpg",
      video: "day2-night.mp4",
      emoji: "🍿",
      stats: [
        ["Popcorn", "✅"],
        ["Dune", "✅"],
        ["Hot girl with hoodie on", "✅"],
        ["Hands held", "1.5 hours"],
      ],
    },
    {
      date: "2026-12-25",
      title: "Christmas",
      photo: "christmas.jpg",
      ratio: "1080 / 1187",
      emoji: "🎄",
      text: "No photo, but the screenshots can tell how happy u were",
    },
    {
      date: "2026-12-26",
      title: "Saturday golf",
      photo: "golf.jpg",
      video: "golf.mp4",
      more: ["golf-faces.jpg", "golf-shoes.jpg"],
      emoji: "⛳️",
      stats: [
        ["Balls hit", "18"],
        ["Balls found", "3"],
        ["Mulligans used", "18"],
      ],
    },
    {
      date: "2026-12-27",
      photo: "sunday.jpg",
      video: "sunday.mp4",
      emoji: "🎬",
      caption: "Watching MY #1 favourite movie of all time",
    },
  ],

  finale: {
    year: 2027,
    title: "Happy new year, Sammie",
    text: "Thank you for the amazing week. I'd like to book you for the next 52.",
    from: "Love, Teik",
    hint: "Tap the sky",
  },
};
