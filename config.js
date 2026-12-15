/* =============================================================================
   BABAS UNITED — SITE CONFIG
   -----------------------------------------------------------------------------
   This is the ONLY file you need to edit for regular updates.
   Keep it in the same folder as index.html.

   QUICK GUIDE
   - Recruitment on/off ........ recruitment.active  (true / false)
   - Survey link ............... recruitment.surveyUrl
   - Team logo ................. team.logoUrl
   - Roster ................... roster.players  (copy a block to add a player)
   - Social links ............. socials  (team)  and  players[].socials
   - Contact email ............ team.email

   LINK RULES (apply to every link in this file)
   - ""            -> hidden (the icon will not appear)
   - "#"           -> icon shows, click shows a "Coming soon" message
   - "https://..." -> real link, opens in a new tab

   TIP: Use **double asterisks** around words to make them bold in text fields.
   ============================================================================= */

const SITE_CONFIG = {

  /* ---------------------------------------------------------------- TEAM -- */
  team: {
    name: "BABAS UNITED",
    game: "FREE FIRE",
    tagline: "FREE FIRE ESPORTS",
    region: "BANGLADESH",
    email: "thebabasunited@gmail.com",
    // Hosted PNG/SVG logo. Leave "" to use the built-in vector eagle crest.
    logoUrl: "https://raw.githubusercontent.com/SlasherOfficial/thebabas/main/thebabas.png"
  },

  /* -------------------------------------------------------------- LOADER -- */
  loader: {
    enabled: true,        // false = skip the loading intro
    minDurationMs: 1600   // shortest time the intro stays on screen
  },

  /* ---------------------------------------------------------------- HERO -- */
  hero: {
    badge: "Garena Free Fire · South Asia / Bangladesh",
    description:
      "A competitive **Garena Free Fire** esports organization from Bangladesh — built on disciplined rotations, sharp communication, and a four-player unit that plays as one.",
    // Recruitment status box is added automatically as the 4th stat.
    stats: [
      { value: "FREE FIRE", label: "Game" },
      { value: "BD",        label: "Region" },
      { value: "MAIN 4",    label: "Lineup" }
    ]
  },

  /* -------------------------------------------------------------- TICKER -- */
  ticker: [
    "Babas United",
    "Free Fire Esports",
    "Bangladesh",
    "Main 4 Squad",
    "Built To Win",
    "Disciplined Rotations"
  ],

  /* --------------------------------------------------------------- ABOUT -- */
  about: {
    paragraphs: [
      "**BABAS UNITED** is a competitive **Free Fire** esports organization based in Bangladesh. We build our game around clear communication, intelligent positioning, and the kind of chemistry that only comes from a tightly-knit main four.",
      "Every scrim and practice block is engineered to sharpen squad habits — from early-game looting and zone timing to coordinated endgame executions under pressure."
    ],
    pillars: [
      { icon: "fa-crosshairs",   title: "Disciplined Rotations",
        text: "Structured zone movement, compound control, and calm decision-making when the circle closes in." },
      { icon: "fa-users-gear",   title: "Four-Player Synergy",
        text: "Defined roles and coordinated pushes built around a main 4 that trains, reviews, and wins together." },
      { icon: "fa-chart-line",   title: "Relentless Improvement",
        text: "Every match is reviewed, every mistake is a lesson, and every week the standard goes up." }
    ],
    snapshot: [
      { label: "Game Title",  title: "Garena Free Fire",        text: "Dedicated competitive Free Fire lineup." },
      { label: "Region",      title: "South Asia / Bangladesh", text: "Operating on Bangladesh / South Asia server schedules (UTC+6)." },
      { label: "Team Focus",  title: "Core 4 Alignment",        text: "Consistent practice, role clarity, and team-first play." },
      { label: "Recruitment", title: "Survey-Based Tryouts",    text: "Spots open selectively and are managed through our Google Survey." }
    ]
  },

  /* -------------------------------------------------------------- ROSTER -- */
  roster: {
    lead: "Our main 4-player Free Fire lineup — four roles, one squad.",
    /* Copy a whole { ... } block to add a player.
       photo: optional image URL for the player card (leave "" for the silhouette).
       icon:  any Font Awesome solid icon name, e.g. fa-crown, fa-bullseye, fa-bolt, fa-shield */
    players: [
      {
        ign: "বাঁশㅤবাবাㅤ",
        realName: "Pritom Sen • Bangladesh",
        slotLabel: "Slot 01",
        role: "In-Game-Leader",
        icon: "fa-crown",
        photo: "./igl.jpg",
        infoLeftLabel: "Focus",  infoLeftValue: "Calls & Entry",
        infoRightLabel: "Mode",  infoRightValue: "BR & CS",
        socials: { facebook: "https://www.facebook.com/share/1A7AraWxXT/?mibextid=wwXIfr", youtube: "", instagram: "" }
      },
      {
        ign: "ওরেㅤবাবাㅤ",
        realName: "Ovijit • Bangladesh",
        slotLabel: "Slot 02",
        role: "Sniper",
        icon: "fa-bullseye",
        photo: "./sniper.jpg",
        infoLeftLabel: "Focus",  infoLeftValue: "Long Range & Cover",
        infoRightLabel: "Mode",  infoRightValue: "BR & CS",
        socials: { facebook: "https://www.facebook.com/share/1AH7dLCCUB/", youtube: "", instagram: "" }
      },
      {
        ign: "আমারㅤবাবা ",
        realName: "Araf Khan • Bangladesh",
        slotLabel: "Slot 03",
        role: "Rusher",
        icon: "fa-bolt",
        photo: "./rusher.jpg",
        infoLeftLabel: "Focus",  infoLeftValue: "Close Combat Push",
        infoRightLabel: "Mode",  infoRightValue: "BR & CS",
        socials: { facebook: "https://www.facebook.com/share/1C9kiin1zW/?mibextid=wwXIfr", youtube: "", instagram: "" }
      },
      {
        ign: "ব্ল্যাকㅤবাবা",
        realName: "Emon Hasan • Bangladesh",
        slotLabel: "Slot 04",
        role: "Flanker",
        icon: "fa-shield",
        photo: "./flanker.jgp",
        infoLeftLabel: "Focus",  infoLeftValue: "Off-Angles & Hold",
        infoRightLabel: "Mode",  infoRightValue: "BR & CS",
        socials: { facebook: "https://www.facebook.com/share/1Dj14dcBUk/?mibextid=wwXIfr", youtube: "", instagram: "" }
      }
    ]
  },

  /* --------------------------------------------------------- RECRUITMENT -- */
  recruitment: {
    active: false,                 // true = OPEN, false = CLOSED
    surveyUrl: "#",                // Google Survey / Form link
    lead: "Think you've got what it takes? Apply through our Google Survey when spots are open.",
    openTitle: "Free Fire Tryout Survey Is Open",
    openNote:
      "Recruitment is currently OPEN. Submit your Free Fire UID, preferred role, and availability in the survey.",
    closedTitle: "Recruitment Closed",
    closedNote:
      "Recruitment is currently CLOSED. We are focused on our main 4 lineup and will reopen the survey when a spot becomes available.",
    closedHint: "Follow our socials to know when spots reopen.",
    // Shown only while recruitment is open
    requirements: [
      { icon: "fa-id-card",   title: "Free Fire UID",  text: "So we can check your profile" },
      { icon: "fa-crosshairs", title: "Preferred Role", text: "Entry, sniper, support, flank" },
      { icon: "fa-clock",     title: "Availability",   text: "Practice hours in UTC+6" }
    ],
    faq: [
      { q: "What do I need to apply?",
        a: "Your Free Fire UID, preferred role, device, and your usual availability in Bangladesh time (UTC+6)." },
      { q: "How are players chosen?",
        a: "We review survey responses, then invite shortlisted players to a tryout to evaluate communication, game sense, and fit with the squad." },
      { q: "Is recruitment always open?",
        a: "No. We open the survey only when a spot is available. Check the status badge above or follow our socials for updates." }
    ]
  },

  /* -------------------------------------------------------------- SOCIALS -- */
  // Team socials (navbar, mobile menu, footer). Supported: facebook, youtube,
  // instagram, tiktok, discord, x, twitch, whatsapp, telegram
  socials: {
    facebook: "#",
    youtube: "#",
    instagram: "#",
    tiktok: "",
    discord: ""
  },

  // Extra links in the footer, e.g. { label: "Discord Server", url: "https://..." }
  teamLinks: [
    // { label: "Discord Server", url: "#" }
  ],

  comingSoonMessage: "Coming soon!",

  /* -------------------------------------------------------------- FOOTER -- */
  footer: {
    description:
      "BABAS UNITED — a competitive Free Fire esports organization from Bangladesh.",
    disclaimer: "Not affiliated with Garena. Free Fire is a trademark of Garena."
  }
};
