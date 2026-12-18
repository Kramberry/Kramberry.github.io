// Everything on the site is driven by this file. Edit freely.
// Private projects show their name, description and stack, but no source link.
// Set `show: false` to hide a project entirely.

window.PORTFOLIO = {
  name: "Kram",
  intro: "I build tools for the things I care about: games, small businesses, and the people who use them. Most of my projects start because something I use every day is slower or clunkier than it should be.",
  status: "Open to new roles and freelance work.",
  github: "https://github.com/Kramberry",
  email: "", // add an address to show an email link
  linkedin: "", // optional

  // "What I work with": plain list, no levels.
  stack: [
    { name: "Java", note: "Plugins and event-driven code." },
    { name: "Python", note: "Flask and Streamlit apps, pandas, Excel and PDF generation, Windows executables with PyInstaller." },
    { name: "JavaScript", note: "Next.js App Router, React components, API routes." },
    { name: "HTML and CSS", note: "Tailwind or hand-written design systems, responsive layouts, print-ready styling." },
    { name: "APIs", note: "REST clients, OAuth 2.0 with PKCE, the OSRS Wiki prices API." },
    { name: "Data", note: "Prisma, PostgreSQL, Supabase, plain JSON when that's enough." },
    { name: "Tooling", note: "Git and GitHub, Gradle, npm, Claude Code as a pair programmer." },
  ],

  // status: "complete" (green in the quest list) | "in-progress" (yellow)
  // done: steps shown struck through, like a finished quest step
  // todo: steps still ahead
  // repo: GitHub repo name, used by scripts/sync-github.mjs for commit counts and dates.
  //       To keep a repo name off the public site, leave it empty and map the project
  //       name to the repo in private/repos.json (gitignored).
  projects: [
    {
      show: true,
      name: "Plugins",
      repo: "", // repo name kept in private/repos.json so it isn't published
      private: true,
      status: "complete",
      kind: "A collection of plugins, written in Java",
      summary: "A private selection of plugins that help with everyday use.",
      done: [
        "Build and maintain them over time",
      ],
      stack: ["Java", "Gradle", "API"],
      note: "My largest codebase so far: over two hundred Java files.",
    },
    {
      show: true,
      name: "Fancy Hitsplats",
      repo: "fancy-hitsplats",
      private: false,
      status: "complete",
      kind: "A RuneLite plugin, written in Java",
      summary: "Damage numbers in the style of MapleStory or World of Warcraft, drawn on top of the game's own hitsplats.",
      images: [
        { src: "images/fancy-hitsplats.webp", width: 1028, height: 748,
          alt: "A Giant Mole being hit for 27: the number is drawn in chunky orange MapleStory style over a large red hitsplat, with three pictures fanning out above it.",
          caption: "MapleStory style, with the optional image burst on." },
      ],
      done: [
        "Line the numbers up with the game's own hitsplat slots and heights",
        "Offer two styles, MapleStory and World of Warcraft, with pop-in and crit effects",
        "Add an optional image burst that loads pictures in the background so the game never stalls",
        "Get it approved on the RuneLite Plugin Hub, where any player can install it",
      ],
      stack: ["Java", "RuneLite API", "Java 2D"],
      note: "Every hit deserves a little celebration.",
    },
    {
      show: true,
      name: "ShiftDesk",
      repo: "PyScheduler",
      private: false,
      status: "complete",
      kind: "A desktop scheduling app, written in Python",
      summary: "A weekly staff-schedule builder for a small print shop, laid out like a shop-floor planning board. It runs locally, needs no internet, and exports to Excel and PDF in one click.",
      // Optional screenshots, shown under the summary. Paths are relative to the site root.
      images: [
        { src: "images/shiftdesk-schedule.webp", width: 1500, height: 1100,
          alt: "The ShiftDesk schedule board: a week of shifts for six people, with time pickers, colour-coded role tags, yellow day-off cells and weekly hour totals.",
          caption: "The schedule board. Hours update as you type, with unpaid breaks taken out." },
        { src: "images/shiftdesk-excel.png", width: 1058, height: 515,
          alt: "The same week exported to Excel: colour-coded day columns with dates, PTO cells, a Total Hours column and a team total row.",
          caption: "The same week exported to Excel, with real-number totals and a live team total." },
      ],
      done: [
        "Package it as a Windows executable so there's nothing to install",
        "Calculate hours automatically and handle PTO and multi-role shifts",
        "Remember last week's schedule between sessions",
        "Plan several weeks at once in tabs, and copy shifts from the previous week or any saved one",
        "Redesign it as a planning board with colour-coded roles, in plain CSS with no framework",
        "Take unpaid breaks out of hours, with one rule shared by the screen, print, Excel and PDF",
        "Let each shop choose its work days, weekends included, without losing hidden shifts",
        "Export Excel sheets with real-number totals, a live team total and print-ready page setup",
      ],
      stack: ["Python", "Flask", "openpyxl", "ReportLab", "HTML", "CSS", "PyInstaller"],
      note: "Built so a manager would never have to fight a spreadsheet again.",
    },
    {
      show: true,
      name: "Waypoint+",
      repo: "", // repo name kept in private/repos.json
      private: true,
      status: "complete",
      kind: "A World of Warcraft addon, written in Lua",
      summary: "Gear, recipe and dungeon tools for WoW: Forever that answer the questions I'd otherwise alt-tab to look up. It extends an existing leveling addon and is shared with a few friends.",
      done: [
        "Score gear across the whole character: set bonuses, hit caps, procs, weapon speed and enchants",
        "Build a searchable recipe book that shows where each recipe comes from and filters by skill",
        "Show every dungeon's quest chains, with a small notice when one becomes available",
        "Check which quest items in your bags are safe to delete, with the reason for each",
        "Add a dungeon map with a position arrow, and a loot journal that fills in as you play",
        "Write test scripts for the gear scoring and dungeon quest logic",
      ],
      stack: ["Lua", "WoW addon API", "Python", "JavaScript"],
      note: "Fewer browser tabs, more questing.",
    },
    {
      show: true,
      name: "GE Flipper",
      repo: "ge-tracker",
      private: true,
      status: "complete",
      kind: "A trading dashboard, written in Python",
      summary: "A Grand Exchange dashboard that pulls live prices, accounts for GE tax, and tracks open and completed flips.",
      done: [
        "Work out live margins with the 2% tax, its cap and its exemptions built in",
        "Find combination flips: items bought, combined and resold",
        "Track holdings and history, with automatic backups",
      ],
      stack: ["Python", "Streamlit", "pandas", "OSRS Wiki API"],
      note: "Buy low, sell high, log everything.",
    },
    {
      show: true,
      name: "Spotify Controller",
      repo: "runelite-spotify-controller",
      private: false,
      status: "complete",
      kind: "A RuneLite plugin, written in Java",
      summary: "Control Spotify from inside RuneLite: play, pause, skip, volume and album art, without alt-tabbing.",
      done: [
        "Sign in with OAuth and PKCE, so no client secret ships with the plugin",
        "Add a sidebar panel and a floating mini player",
      ],
      stack: ["Java", "Spotify Web API", "OAuth 2.0"],
      note: "Alt-tabbing mid-raid is how you die.",
    },
    {
      show: true,
      name: "Mail Totals Tracker",
      repo: "", // no source link on purpose; mapped in private/repos.json
      private: false,
      status: "complete",
      kind: "A shared spreadsheet, built in Excel",
      summary: "A one-sheet tracker that adds up a print shop's outgoing letters and flats by category. It replaces a paper notepad.",
      done: [
        "Total every category, and the whole day, as numbers are typed in",
        "Reject anything that isn't a number, zero or higher",
        "Leave blank rows so staff can name their own categories",
        "Keep it free of macros so it works in Excel on the web and in Teams",
        "Write setup notes for putting it in a shared Teams channel",
      ],
      stack: ["Excel", "Microsoft Teams"],
      note: "Sometimes the right tool is one good spreadsheet.",
    },
    {
      show: true,
      name: "Nutrition Platform",
      repo: "",
      private: true,
      status: "in-progress",
      kind: "A full-stack web app, written in JavaScript",
      summary: "A subscription nutrition platform with a TDEE calculator, food logging, meal planning and grocery pricing.",
      done: [
        "Build the TDEE calculator and calorie tracker",
        "Add food search with images",
        "Set up sign-in with Supabase and the database with Prisma and Postgres",
      ],
      todo: [
        "Meal planning",
        "Grocery price lookups",
        "Subscriptions with Stripe",
      ],
      stack: ["Next.js", "React", "Prisma", "PostgreSQL", "Supabase", "Stripe"],
      note: "",
    },
  ],

  // "Outside of work". Rewrite these in your own words.
  interests: [
    { name: "Old School RuneScape", text: "My longest-running game, and the reason half my projects exist. If something in OSRS is tedious, I'll probably end up writing a plugin for it." },
    { name: "World of Warcraft", text: "Raids, dungeons and the kind of coordination that feels a lot like shipping software with a team." },
    { name: "Anime", text: "Mostly long-running shonen with the odd slice-of-life in between. I have a weakness for a good training arc, which probably explains the side projects." },
    { name: "Computers", text: "Building, tweaking and breaking machines, then figuring out exactly why they broke." },
  ],

  training: "Currently working through the backend path on Boot.dev.",
};
