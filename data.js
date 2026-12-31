/* ------------------------------------------------------------------
   EVERYTHING YOU MIGHT WANT TO CHANGE LIVES IN THIS FILE.
   Edit the words between the quotes. Keep the quotes and commas.
   ------------------------------------------------------------------ */
window.SITE = {
  her: "Yerin",
  me: "Kagan",
  title: "Yerin & Kagan",
  subtitle: "our first three months, wrapped",
  metDate: "2026-09-09",          // the day we met (year-month-day). Used for the day counter.
  cities: "Waterloo & London",

  /* The little movie that plays first. One line per moment, in order. */
  intro: [
    { scene: "title",  small: "for Yerin",                          big: "Our first three months" },
    { scene: "drones", small: "September 9 · Waterloo orientation", big: "We met under the drone show" },
    { scene: "room",   small: "Your room",                          big: "May I be your boyfriend? (you said yes)" },
    { scene: "booth",  small: "London, Ontario",                    big: "Our photobooth strip" },
    { scene: "bday",   small: "My birthday",                        big: "Crème brûlée and you" },
    { scene: "school", small: "Waterloo",                           big: "So. Much. School. Together." },
    { scene: "house",  small: "Most recently · London",             big: "Staying at your house" },
    { scene: "finale", small: "Happy 3 months",                     big: "and happy new year, Yerin" }
  ],

  /* The timeline. Oldest first here; the site shows the newest first.
     "scene" picks the cartoon used when a chapter has no photos yet.
     To add a photo: upload it into the photos folder, then add a line like
       { src: "your-photo.jpg", caption: "something cute" },
     inside that chapter's photos: [ ... ]                                   */
  chapters: [
    {
      title: "Under the drones",
      when: "September 9, 2026",
      place: "Waterloo orientation",
      scene: "drones",
      text: "A sky full of drones, a crowd full of people, and somehow out of everyone there, you. I didn't know it yet, but that was the start of my favourite story.",
      photos: [
        { src: "met-1.jpg", caption: "the first hello" },
        { src: "met-2.jpg", caption: "glow sticks & you" },
        { src: "met-3.jpg", caption: "the walk I didn't want to end" }
      ]
    },
    {
      title: "I asked you out",
      when: "",
      place: "Your room",
      scene: "room",
      text: "A big sign, a bunch of roses, and me way more nervous than I looked. You said yes. Best yes of my life.",
      photos: [
        { src: "asked-out.jpg", caption: "may I be your boyfriend?" }
      ]
    },
    {
      title: "Our photobooth",
      when: "",
      place: "London, Ontario",
      scene: "booth",
      text: "Four little frames of us being us. I still look at it all the time.",
      photos: [
        { src: "booth-strips.jpg", caption: "our strips" },
        { src: "booth-mirror.jpg", caption: "inside the booth" }
      ]
    },
    {
      title: "My birthday",
      when: "",
      place: "",
      scene: "bday",
      text: "Crème brûlée, \"Birthday\" written in chocolate, and you next to me making silly faces. You made the day feel special, and I noticed every bit of it.",
      photos: [
        { src: "bday-cake.jpg", caption: "birthday boy" },
        { src: "bday-1.jpg", caption: "tongues out" },
        { src: "bday-2.jpg", caption: "very serious couple" },
        { src: "bday-4.jpg", caption: "I can't stop smiling" },
        { src: "bday-3.jpg", caption: "just eyes" }
      ]
    },
    {
      title: "Lots of school",
      when: "",
      place: "Waterloo",
      scene: "school",
      text: "Library days, late nights, too much coffee. Studying is a lot better next to you.",
      photos: [
        { src: "school-pac.jpg", caption: "go warriors" }
      ]
    },
    {
      title: "Staying at your place",
      when: "December 2026",
      place: "London, Ontario",
      scene: "house",
      text: "Most recently, I came up to London and stayed at your house. Cozy, warm and my favourite few days.",
      photos: [
        { src: "pottery.jpg", caption: "Yerin + Kagan, 12.26" }
      ]
    }
  ],

  /* Our songs. To get the real player: in Spotify tap ··· > Share > Copy song link,
     then paste it between the quotes after spotify:                              */
  songs: [
    { title: "All I Did Was Dream of You", artist: "beabadoobee feat. The Marías", spotify: "" },
    { title: "the feeling", artist: "Steve Lacy", spotify: "" },
    { title: "Lovesong", artist: "beabadoobee", spotify: "" },
    { title: "Love You Anyway", artist: "The Marías", spotify: "" },
    { title: "Sure Thing", artist: "Miguel", spotify: "" },
    { title: "the perfect pair", artist: "beabadoobee", spotify: "" }
  ],

  /* Her playlist. It plays right on the page once the site is on GitHub. */
  playlist: { name: "your playlist 🏹", count: 77, url: "https://open.spotify.com/playlist/14fSWBXwRpESh0yjwkyCVr" },

  /* Photos of us. To add one: upload it to the repository, then add its file name
     to this list (newest at the top), like "IMG_6001.jpg",                       */
  autoGallery: false,
  gallery: [
    "IMG_5854.jpg",
    "IMG_5848.jpg",
    "IMG_5841.jpg",
    "IMG_5832.jpg",
    "IMG_5683.jpg",
    "IMG_5682.jpg",
    "IMG_5642.jpg",
    "IMG_5608.jpg",
    "IMG_5607.jpg",
    "IMG_5535.jpg",
    "IMG_5485.jpg",
    "IMG_5483.jpg",
    "IMG_5422.jpg",
    "IMG_5416.jpg",
    "IMG_5342.jpg"
  ],

  /* Your letter to her. She taps the envelope to open it.
     Write your own words here. Leave an empty line between paragraphs.
     (This is a draft to get you started: make it yours.)               */
  letter: {
    to: "Yerin",
    body: `I cant believe it’s only been 3 months since we first met each other, it feels like i've known you for years, but also like we still have so much more to do together. And every moment i get to be with you makes me feel more and more lucky that i get to spend each day with the most amazing kind loving cute person in the world.

From the drone show on the first night, to asking you out in your room with my heart pounding, to our photobooth strips, my birthday, all those long school days in Waterloo, and staying at your place in London. AND MANY MANY MORE are memories, that I’m going to treasure. And I hope we make many more memorise worthy of cherishing forever. 

I know I haven't always been perfect, but I want you to know how much you mean to me, and that I'm going to keep showing up for you. And no matter what ups and downs our future holds, I’m still going to choose you and love you everyday no matter what happens!

Happy New year, I love you sososososo much`,
    from: "Kagan"
  },

  /* The Wrapped-style recap. Days, photos and chapters are counted for you. */
  wrapped: {
    cities: [
      { name: "Waterloo", note: "the drone show, the gym, so much school" },
      { name: "London, Ontario", note: "our photobooth, staying at your place" }
    ],
    numbers: [
      { n: 2, label: "photobooth strips" },
      { n: 1, label: "\"May I be your boyfriend?\" sign" },
      { n: 1, label: "birthday crème brûlée" }
    ],
    topMoment: { src: "asked-out.jpg", title: "May I be your boyfriend?", note: "You said yes.", caption: "the start of us" }
  },

  /* Our 2027 bingo card: 24 things to do together (the middle square is free). */
  bingo: [
    "take more pictures", "spend more time together", "picnic in the park", "photobooth round two",
    "cook dinner together", "watch the sunrise", "road trip", "ice skating",
    "find a new favourite café", "bake something", "concert together", "aquarium date",
    "museum date", "pillow fort movie night", "stargazing", "thrift date",
    "karaoke night", "day trip to Toronto", "arcade night", "sunset walk",
    "film camera day", "letters to future us", "pottery class", "see the drones again"
  ],

  closing: "Here's to 2027, and every year after it. I love you, Yerin."
};
