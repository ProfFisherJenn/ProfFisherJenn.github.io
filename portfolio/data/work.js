/* ==========================================================================
   work.js — all the words on the site live here.

   Each item is one case study. Each "story" entry is one section of it.
   Tag a section with skills (see TAGS) and it shows up when someone
   filters the home page by that skill, with a link straight to it.

   PUBLISH:   status "live" (or "planned" to hide; preview with ?dev=1)
   ORDER:     "order" sets the home page and next-case order
   COVER:     images/tiles/<id>.jpg, 1200 × 900 (or set "image")
   IMAGES:    a section's images live in "base" (default images/projects/<id>/)
   TEXT:      **bold** works. Anything starting with TODO shows yellow.
   ========================================================================== */

window.SITE = {

  /* Skills. These are the filter buttons on the home page. */
  TAGS: [
    { id: "design",      label: "Graphic design" },
    { id: "type",        label: "Typography" },
    { id: "publication", label: "Publication" },
    { id: "motion",      label: "Motion & digital ads" },
    { id: "events",      label: "Events & promotion" },
    { id: "ops",         label: "Design ops & automation" },
    { id: "ai",          label: "AI-assisted" },
    { id: "learning",    label: "Learning design" }
  ],

  /* Role links for applications: ?view=designops etc. (not buttons) */
  PRESETS: [
    { id: "senior",    label: "senior graphic design", tags: ["design", "type", "publication", "motion"] },
    { id: "designops", label: "design ops",            tags: ["ops"] },
    { id: "aiwork",    label: "AI-assisted work",      tags: ["ai"] }
  ],

  ITEMS: [

    /* ============================ 1 ============================ */
    { id: "evolution-ink", title: "Evolution Ink", depth: "case", status: "live", order: 1,
      url: "work/evolution-ink/index.html",
      image: "work/evolution-ink/images/eia-campaign-proof.jpg",
      tags: ["design", "motion", "events", "ops"],
      caption: "11 years as one client's whole creative team, and the automated ad workflow I built.",
      summary: "11 years as a tattoo and piercing studio's whole creative department: thousands of ads, packaging, merch, event promotions, and an automated workflow for animated campaigns.",
      base: "work/evolution-ink/images/",
      hero: "eia-campaign-proof.jpg", heroSize: "994 × 896", heroRatio: "1x1",
      heroAlt: "One campaign in six ad sizes: a tattooed woman taking a selfie, red heart notifications, the headline Get the Ink That Gets the Likes, and the Evolution Ink lion logo on purple.",
      meta: [
        { label: "Role", value: "Freelance designer, copywriter, animator" },
        { label: "Since", value: "2016" },
        { label: "Tools", value: "Photoshop, Illustrator, InDesign, Animate" }
      ],
      stats: [
        { num: "4,200+", label: "finished pieces" },
        { num: "229", label: "animated HTML5 ads" },
        { num: "37", label: "animated campaigns" },
        { num: "4–5", label: "change requests in 11 years" }
      ],
      story: [
        { id: "briefs", heading: "One-line brief in, campaign out", tags: ["design"],
          text: "He'd send a sentence, like \"I need ads for Mother's Day.\" I did the rest: concept, copy, design, every size and format.",
          images: [
            { file: "evo-brief-mothers-day.jpg", caption: "What \"I need ads for Mother's Day\" became.", alt: "TODO: describe the Mother's Day pieces", ratio: "16x9", size: "2304 × 1296" }
          ] },
        { id: "ad-system", heading: "The automated ad workflow", tags: ["motion", "ops", "ai"],
          text: "Every animated campaign needed six ad sizes. I built the Photoshop file so the work could be automated:",
          bullets: [
            "**One file, six sizes.** Artboards, smart objects and live text. 190 layers, none flattened.",
            "**Layer names that export themselves.** The same eight file names in every size.",
            "**Exports that land in place.** An empty mask makes each asset export at full ad size, already positioned.",
            "**A script did the rest.** Built with AI help, it resized the animation and swapped in each size's files.",
            "**Result:** a full campaign in under 4 hours, about 67 KB per ad. TODO: confirm the hours."
          ],
          images: [
            { file: "eia-layers-300x250.png", caption: "Layers named as exports.", alt: "TODO: describe the Layers panel", ratio: "tall", size: "1200 × 1600" },
            { file: "eia-export-folder.png", caption: "48 exports, every one full-size and in position.", alt: "A folder of exported assets in six rows, one per ad size, each with the same eight files." }
          ] },
        { id: "ads", heading: "The ads, running", tags: ["motion"],
          ads: [
            { src: "work/evolution-ink/ads/728x90/index.html", w: 728, h: 90 },
            { src: "work/evolution-ink/ads/300x250/index.html", w: 300, h: 250 },
            { src: "work/evolution-ink/ads/300x600/index.html", w: 300, h: 600 },
            { src: "work/evolution-ink/ads/160x600/index.html", w: 160, h: 600 },
            { src: "work/evolution-ink/ads/320x50/index.html", w: 320, h: 50 },
            { src: "work/evolution-ink/ads/300x50/index.html", w: 300, h: 50 }
          ] },
        { id: "events", heading: "Event promotions", tags: ["events", "design"],
          text: "Themed events and giveaways twice a month, each with a matched kit: ads, a Facebook event graphic, a website banner and email art.",
          images: [
            { file: "evo-event-kit.jpg", caption: "One event kit, every format.", alt: "TODO", ratio: "16x9", size: "2304 × 1296" }
          ] },
        { id: "packaging", heading: "Packaging and merch", tags: ["design"],
          text: "Tin packaging for the shop's aftercare balm, event and store merch, and branded desktop wallpapers.",
          images: [
            { file: "evo-packaging.jpg", caption: "Aftercare balm tin.", alt: "TODO" },
            { file: "evo-merch.jpg", caption: "Merch.", alt: "TODO" }
          ] },
        { id: "print-web", heading: "Print, email and web", tags: ["design", "publication"],
          text: "Gift certificates, booklets, yearly voting campaigns, print ads, years of twice-monthly email blasts with my copy, and a full Wix site redesign.",
          images: [
            { file: "evo-print.jpg", caption: "Print collateral.", alt: "TODO" },
            { file: "evo-email.jpg", caption: "Email blasts.", alt: "TODO" }
          ] }
      ] },

    /* ============================ 2 ============================ */
    { id: "pixel-smiley-lab", title: "Pixel Smiley Lab", depth: "case", status: "live", order: 2,
      url: "work/pixel-smiley-lab/index.html",
      image: "work/pixel-smiley-lab/images/stage-1-lab-compare-smileys.png",
      tags: ["learning", "ai", "design"],
      caption: "A three-stage interactive lab that teaches image resolution, with instant feedback and no extra grading.",
      summary: "A three-stage interactive lab that makes image resolution something students feel, practice and apply, instead of a formula they memorize and forget. I designed it, wrote it and built it with AI.",
      base: "work/pixel-smiley-lab/images/",
      hero: "stage-1-lab-compare-smileys.png", heroSize: "screenshot", heroRatio: "16x9",
      heroAlt: "One smiley painted at five resolutions, all exactly 5 inches wide. Students paint the first four themselves.",
      meta: [
        { label: "Role", value: "Learning experience designer, instructor and builder" },
        { label: "Learners", value: "Raster Imaging (Photoshop) students, in person and online" },
        { label: "Built with", value: "HTML, CSS and JavaScript, with AI; embedded in Canvas" }
      ],
      links: [{ label: "Try it live", url: "https://proffisherjenn.github.io/pixel-smiley-lab/" }],
      stats: [
        { num: "100%", label: "of students scored 70%+ on the quiz, up from 91%" },
        { num: "57%", label: "less spread in quiz scores" },
        { num: "0% → 70%", label: "lowest quiz score, year over year" },
        { num: "0", label: "extra grading: one certificate" }
      ],
      story: [
        { id: "overview",
          columns: [
            { label: "Problem", heading: "Students could recite it, not use it",
              text: "Resolution is the first technical idea in Photoshop, and the one students struggle with longest. They could recite the formula and still resample wrong, which showed up later as bloated files and 20-minute uploads." },
            { label: "Solution", heading: "Feel it, practice it, apply it",
              text: "One link, three stages: paint pixels to feel resolution, practice the math with feedback on every answer, then size real images in a working copy of Photoshop's Image Size dialog." },
            { label: "Results", heading: "Fewer students left behind",
              text: "Compared with the year before, every student scored 70% or higher on the image sizing quiz, the lowest score rose from 0% to 70%, and scores were far more consistent." }
          ] },

        { id: "stage-1", label: "Stage 1 · Feel it", heading: "Pixel Smiley Lab", tags: ["learning", "design"],
          text: "I open the unit with a question students can't answer yet: what size is a pixel? Then they paint the same smiley on a 5-inch canvas at four resolutions. At 5 ppi the curve fights them. At 25 ppi it almost draws itself.",
          bullets: [
            "**The math unlocks the art.** Each level opens only after the student solves its resolution equation.",
            "**Just enough painting.** Students paint 25% of each smiley, then auto-fill the rest: enough to feel the difference without turning a concept into a coloring page.",
            "**Write, then quiz.** A side-by-side comparison and a reflection come before two check-your-understanding questions."
          ],
          images: [
            { file: "stage-1-lab-start-screen.png", caption: "The opening question and what to expect.", alt: "The Pixel Smiley Lab start screen asking what size a pixel is.", ratio: "16x9" },
            { file: "stage-1-lab-equation-incorrect-feedback.png", caption: "The canvas stays locked until the math is right.", alt: "A resolution equation with an incorrect answer and feedback.", ratio: "16x9" },
            { file: "stage-1-lab-painting-in-progress.png", caption: "Painting a level on a coarse pixel grid.", alt: "A student painting a smiley on a coarse pixel grid.", ratio: "16x9" }
          ] },

        { id: "stage-2", label: "Stage 2 · Practice it", heading: "Resolution worksheet", tags: ["learning"],
          text: "In class it's a paper worksheet. Online it's an interactive page that keeps the paper version's tables and checks every answer as students go. The paper version cleared up more confusion than any explanation I'd given, so the digital one copies it.",
          bullets: [
            "**Feedback for the real mistakes.** I wrote a response for each error I'd seen in class: multiplying instead of dividing, pixels where inches belong, swapped width and height, the wrong units, Resample on at the wrong step.",
            "**Help that escalates.** Unlimited retries, a hint after two misses, and the answer after three, which students still have to type to move on.",
            "**Numbers only.** Fields accept numbers, so \"42 in\" is never marked wrong for formatting.",
            "**Ends with judgment.** The last task is a client request where the right answer is \"this image isn't big enough.\""
          ],
          images: [
            { file: "stage-2-worksheet-table-incorrect-feedback.png", caption: "Feedback names the mistake: \"looks like you multiplied.\"", alt: "A worksheet table with an incorrect cell and a specific explanation.", ratio: "16x9" },
            { file: "stage-2-worksheet-resample-feedback.png", caption: "It names the Resample setting only when the numbers show it was wrong.", alt: "Worksheet feedback explaining a Resample mistake.", ratio: "16x9" },
            { file: "stage-2-worksheet-client-scenario.png", caption: "The client scenario: professional judgment, not just a number.", alt: "A client request asking whether an image can be printed at a larger size.", ratio: "16x9" }
          ],
          quote: { text: "Because I actually had to do it myself, on paper.", by: "Raster Imaging student, Fall 2026, on why the worksheet worked" } },

        { id: "stage-3", label: "Stage 3 · Apply it", heading: "Image Size Explorer", tags: ["learning", "design"],
          text: "A working copy of Photoshop's Image Size dialog with six guided scenarios. Every image is drawn at true relative size, so students see what each Resample decision does to the pixels and to the print.",
          bullets: [
            "**Three rules to work by:** set resolution first with Resample off, change size second with Resample on, and never upsample.",
            "**The enlarge trap:** Photoshop reports more pixels, but the image is no sharper than before.",
            "**A real classroom problem:** the last scenario uses the oversized stock photos that caused 20-minute uploads."
          ],
          images: [
            { file: "stage-3-explorer-opening.png", caption: "The rules, the dialog and the true-scale preview, all at once.", alt: "The Image Size Explorer showing the rules, a replica dialog and a preview.", ratio: "16x9" },
            { file: "stage-3-explorer-enlarge-trap.png", caption: "The enlarge trap.", alt: "An enlarged image with more pixels but no added detail.", ratio: "16x9" },
            { file: "stage-3-explorer-stock-background.png", caption: "Built from the oversized stock photos students actually used.", alt: "A scenario resizing an oversized stock photo for a layout.", ratio: "16x9" }
          ] },

        { id: "results", heading: "Results", tags: ["learning"],
          text: "Image sizing quiz, Fall 2025 (before the lab) compared with Fall 2026 (with it), 23 students each.",
          bullets: [
            "**Every student scored 70% or higher,** up from 21 of 23 the year before.",
            "**The lowest score rose from 0% to 70%.**",
            "**Scores became far more consistent:** the spread (standard deviation) dropped 57%, from 20.9 to 8.9 points.",
            "**The average rose from 81.8% to 84.9%,** with the gain coming from students who would otherwise have struggled.",
            "In the class review of the worksheet, almost no wrong answers came up.",
            "These are two different classes, so I read this as strong encouragement rather than proof. Next, I'll compare individual quiz questions to see which concepts improved most."
          ] },

        { id: "decisions", heading: "Decisions that mattered", tags: ["learning"],
          bullets: [
            "**It started with one question.** Students still struggled with resolution, so I asked: \"What size is a pixel?\" That became simple math grids showing how more pixels per inch makes a clearer image, then a full 3-part interactive activity on resolution and image sizing.",
            "**Low-tech first.** The paper worksheet worked, so the digital version keeps its layout instead of reinventing it.",
            "**One link, two ways in.** In-person students enter a class code after the paper worksheet; online and absent students do it interactively."
          ] },

        { id: "certificate", heading: "A certificate instead of a gradebook", tags: ["learning", "ops"],
          text: "Students download one image showing their painted smileys, every answer and every reflection, with a unique code to verify authenticity. Grading is complete or incomplete, and the reflections show me where the class is still confused.",
          images: [
            { file: "completion-certificate.png", caption: "The certificate, generated in the browser.", alt: "A completion certificate with painted smileys, answers and reflections.", ratio: "16x9" },
            { file: "mobile-worksheet-feedback-390.png", caption: "Fully responsive for review on a phone.", alt: "The worksheet's feedback on a phone screen.", ratio: "tall" }
          ] },

        { id: "built-with-ai", heading: "Built with AI, directed by me", tags: ["ai"],
          text: "A static web app on GitHub Pages, embedded in Canvas. I built it with AI-assisted development: I designed every interaction, wrote all the content and feedback, and reviewed every iteration.",
          bullets: [
            "**Next:** more stages for cropping and canvas size, and the same diagnostic feedback in other courses where students practice calculations."
          ] }
      ] },

    /* ============================ 3 ============================ */
    { id: "typography-learning", title: "Teaching typography", depth: "case", status: "live", order: 3,
      url: "work/typography-learning/index.html",
      tags: ["type", "learning", "design"],
      caption: "Hands-on type activities, a tutorial library, and a Serif Deputy designation.",
      summary: "I teach type by making it physical, interactive and visible: hands-on activities, a video library with international viewers, and a Serif Deputy designation.",
      stats: [
        { num: "28", label: "tutorial videos" },
        { num: "1,000+", label: "organic views on top videos" },
        { num: "4", label: "hands-on type activities" }
      ],
      story: [
        { id: "activities", heading: "Hands-on type activities", tags: ["type", "learning", "design"],
          bullets: [
            "**Interactive font pairing practice:** a clickable InDesign activity with feedback on every choice.",
            "**Font psychology survey:** a Likert-scale activity on how typefaces make people feel.",
            "**Floor-tile kerning:** students kern giant letters on the hallway floor.",
            "**Type classification hunt:** find and classify typefaces in the real world."
          ],
          images: [
            { file: "type-font-pairing.jpg", caption: "Font pairing practice.", alt: "TODO" },
            { file: "type-font-psychology.jpg", caption: "Font psychology survey.", alt: "TODO" },
            { file: "type-kerning-floor.jpg", caption: "Floor-tile kerning.", alt: "TODO" },
            { file: "type-hunt.jpg", caption: "Type classification hunt.", alt: "TODO" }
          ] },
        { id: "videos", heading: "Video library", tags: ["type", "learning", "motion"],
          text: "28 typography and Adobe workflow tutorials. With zero promotion, top videos passed 1,000 views from viewers around the world.",
          images: [
            { file: "type-youtube-grid.jpg", caption: "Tutorial thumbnails.", alt: "TODO", ratio: "16x9", size: "2304 × 1296" }
          ] },
        { id: "serif-deputy", heading: "Serif Deputy", tags: ["type"],
          text: "TODO: one or two lines on what the Serif Deputy designation is and how you earned it.",
          images: [
            { file: "type-serif-deputy.jpg", caption: "The Serif Deputy badge.", alt: "TODO", ratio: "1x1", size: "1200 × 1200" }
          ] }
      ],
      links: [{ label: "Watch the tutorials", url: "https://youtube.com/@specscreative-cr8" }] },

    /* ============================ 4 ============================ */
    { id: "graduate-showcase", title: "Graduate Showcase", depth: "case", status: "live", order: 4,
      url: "work/graduate-showcase/index.html",
      image: "work/graduate-showcase/images/gs-thumb.jpg",
      tags: ["events", "design"],
      caption: "Grew one program's portfolio night into a 4-program showcase with 200+ attendees.",
      summary: "I grew one program's portfolio night into a division-wide showcase: 4 programs, 102 exhibitors, 200+ attendees.",
      base: "work/graduate-showcase/images/",
      hero: "gs-hero-event-room.jpg", heroSize: "2304 × 1296", heroRatio: "16x9",
      heroAlt: "Graduate Showcase, Spring 2026: four programs across two floors.",
      meta: [
        { label: "Role", value: "Event lead, campaign designer, art director" },
        { label: "When", value: "Led since 2018" },
        { label: "Made", value: "Print, signage, web, wayfinding, sign-in" }
      ],
      stats: [
        { num: "1 → 4", label: "programs in one event" },
        { num: "102", label: "student exhibitors" },
        { num: "200+", label: "attendees, counted by type" },
        { num: "3+", label: "interview offers TODO: confirm" }
      ],
      story: [
        { id: "problem", heading: "The problem",
          text: "A 40-year tradition outgrew one program. In 2026 three more programs joined: five audiences, and students who had never prepared for an event like this." },
        { id: "campaign", heading: "The campaign", tags: ["design", "events"],
          bullets: [
            "**Renamed it.** \"Portfolio Night\" meant nothing to prospective students. \"Graduate Showcase\" did.",
            "**One identity inside the college brand guide,** from a handout to a 10-foot banner.",
            "**A campaign that narrows:** posters for everyone, a handout and web page per program, wayfinding for the night."
          ],
          images: [
            { file: "gs-identity-board.png", caption: "The identity system.", alt: "TODO", ratio: "16x9", size: "2304 × 1296" },
            { file: "gs-campaign-system-overview.jpg", caption: "Posters to wayfinding.", alt: "TODO", ratio: "16x9", size: "2304 × 1296" }
          ] },
        { id: "event", heading: "Running the event", tags: ["events", "ops"],
          bullets: [
            "**Prepared three new programs' students** with an orientation deck and team role worksheets.",
            "**Two floors, food upstairs** to pull guests past every program.",
            "**QR sign-in at every entrance,** sorted by guest type, so we finally knew who came."
          ],
          images: [
            { file: "gs-signin-form.png", caption: "Sign-in, sorted by guest type.", alt: "TODO", size: "1128 × 846" },
            { file: "gs-event-four-programs-group.jpg", caption: "All four programs.", alt: "TODO", ratio: "3x2", size: "2304 × 1536" }
          ] },
        { id: "growth", heading: "Growth", tags: ["events"],
          bullets: [
            "From one program to four, with 102 exhibitors",
            "At least 3 interview offers and 2 internship offers TODO: confirm",
            "My dean asked me to set the 2027 date and expand it"
          ] }
      ] },

    /* ============================ 5 ============================ */
    { id: "halloween-doors", title: "Halloween door contest", depth: "case", status: "live", order: 5,
      url: "work/halloween-doors/index.html",
      image: "images/tiles/ftcc-door-competition.jpg",
      tags: ["design", "events"],
      caption: "A club party grown into a fundraising contest, with a pay-to-vote system I built.",
      summary: "A design club party that grew into a fundraising contest, with a pay-to-vote system I built and a door full of design puns.",
      base: "images/projects/ftcc-door-competition/",
      meta: [
        { label: "Role", value: "Organizer, voting system, entrant" },
        { label: "For", value: "The campus design club" },
        { label: "When", value: "2022–2025" }
      ],
      stats: [
        { num: "$1", label: "per vote" },
        { num: "~$200", label: "raised in 2024" },
        { num: "6", label: "design puns on my door" }
      ],
      story: [
        { id: "party", label: "2022", heading: "It started as a party", tags: ["design", "events"],
          text: "SS, the club advisor, made the party happen. I made the games: a monster can toss, a Witch's Brew cauldron grab and glowing specimen jars. TODO: confirm which pieces you made.",
          images: [
            { file: "door-2022-witchs-brew.jpg", caption: "Witch's Brew game.", alt: "A Witch's Brew poster with a bubbling green cauldron and a list of ingredients to find.", ratio: "tall" },
            { file: "door-2022-monster-cans.jpg", caption: "Monster can toss.", alt: "A pyramid of cans wrapped in bright monster faces.", ratio: "tall" },
            { file: "door-2022-specimen-jar.jpg", caption: "Specimen jars.", alt: "A glowing green jar with a skeleton inside.", ratio: "tall" }
          ] },
        { id: "contest", label: "2023", heading: "The party became a contest", tags: ["events"],
          text: "Faculty decorated their doors, and people voted by paying. TODO: credit each faculty door, with their OK.",
          images: [
            { file: "door-2023-wednesday.jpg", caption: "Wednesday Addams.", alt: "A door with a stained-glass spiderweb and purple and zebra-striped shelves.", ratio: "tall" },
            { file: "door-2023-zombie.jpg", caption: "Help Us.", alt: "A door with bloody handprints and the words Help Us.", ratio: "tall" },
            { file: "door-2023-old-witch.jpg", caption: "The old witch's cottage.", alt: "A door turned into weathered planks with moss, a lantern and a tombstone.", ratio: "tall" }
          ] },
        { id: "my-door", label: "My door", heading: "Design Apothecary", tags: ["design", "type"],
          text: "Jars of studio ailments, each with a label I designed: Creative Juices, Dead Lines, Fresh Set of Eyes, Printers' Bleeds, Paper Jam and Late Points.",
          images: [
            { file: "door-2023-apothecary-full.jpg", caption: "The full door.", alt: "A door with a Happy Haunting Shoppe sign beside shelves of cobwebbed jars lit in purple.", ratio: "tall" },
            { file: "door-2023-creative-juices.jpg", caption: "Creative Juices.", alt: "A jar of glowing blue beads labeled Creative Juices.", ratio: "tall" },
            { file: "door-2023-printers-bleeds.jpg", caption: "Printers' Bleeds.", alt: "A bottle of red liquid with a skull label reading Printers' Bleeds.", ratio: "tall" },
            { file: "door-2023-paper-jam.jpg", caption: "Paper Jam.", alt: "A jar labeled Paper Jam.", ratio: "tall" }
          ] },
        { id: "voting", label: "2024", heading: "Every vote was a donation", tags: ["ops", "design", "events"],
          text: "I built QR code voting: scan, vote on a Google Form, pay $1 a vote on Cash App. It raised almost $200 for the club.",
          images: [
            { file: "door-2024-voting-poster.jpg", caption: "The voting poster I designed.", alt: "TODO: describe the voting poster", ratio: "tall", size: "1200 × 1600" },
            { file: "door-2024-carnival-spider.jpg", caption: "The carnival spider tent.", alt: "TODO", ratio: "tall", size: "1200 × 1600" },
            { file: "door-2024-zombie-disco.jpg", caption: "Zombie disco.", alt: "TODO", ratio: "tall", size: "1200 × 1600" }
          ] },
        { id: "encore", label: "2025", heading: "Encore", tags: ["design"],
          text: "The club closed that spring, but I refreshed my door anyway.",
          images: [
            { file: "door-2025-full.jpg", caption: "Giant spiders and spell books.", alt: "Cobwebbed shelves holding bottles, books, a skull and orange spiders.", ratio: "tall" },
            { file: "door-2025-spiders.jpg", caption: "Guarding the Dead Lines.", alt: "Three orange pumpkin spiders around the Dead Lines jar." }
          ] }
      ] },

    /* ============================ 6 ============================ */
    { id: "algocratic-futures", title: "AlgoCratic Futures", depth: "case", status: "live", order: 6,
      url: "work/algocratic-futures/index.html",
      tags: ["design", "learning"],
      caption: "A parody corporation for role play learning, with the brand and environment to make it real.",
      summary: "A satirical corporate dystopia that turns a cross-program capstone into role play, built on the Cognitive Apprenticeship framework. I designed the brand and the environment that make it feel real.",
      meta: [
        { label: "Role", value: "Co-creator; brand and experience design lead" },
        { label: "With", value: "A programming collaborator, who runs delivery" },
        { label: "Used in", value: "The design and programming capstone" }
      ],
      story: [
        { id: "framework", heading: "The framework", tags: ["learning"],
          text: "Students don't just learn about the workplace. They work for AlgoCratic Futures, a parody corporation, taking on ranks, briefs and clearance levels. It's Cognitive Apprenticeship as role play.",
          quote: { text: "It runs on students. They're the platform.", by: "Me, when asked what platform AF runs on" } },
        { id: "brand", heading: "The brand", tags: ["design"],
          text: "Primary and secondary logos, rank badges, a seven-level color clearance system and a heptagram symbol system.",
          images: [
            { file: "af-logos.jpg", caption: "Logos.", alt: "TODO" },
            { file: "af-rank-badges.jpg", caption: "Rank badges.", alt: "TODO" },
            { file: "af-clearance-colors.jpg", caption: "Color clearance levels.", alt: "TODO" }
          ] },
        { id: "environment", heading: "Environmental and experiential design", tags: ["design", "events"],
          text: "Posters, props and Smile™ product packaging that turn the classroom into AF headquarters. TODO: list the environmental pieces (signage, room setup, props).",
          images: [
            { file: "af-posters.jpg", caption: "The poster series.", alt: "TODO" },
            { file: "af-smile-packaging.jpg", caption: "Smile™ packaging.", alt: "TODO" },
            { file: "af-environment.jpg", caption: "The space. TODO", alt: "TODO" }
          ] },
        { id: "annual-review", heading: "A 60-page satirical annual review", tags: ["publication", "ai", "ops"],
          text: "I defined custom styles for AI-written text, then mapped them straight to InDesign styles, so a 60-page document was ready to design immediately.",
          images: [
            { file: "af-annual-review-spread.jpg", caption: "A spread.", alt: "TODO", ratio: "16x9", size: "2304 × 1296" }
          ] }
      ] },

    /* ============================ 7 ============================ */
    { id: "success-of-failure", title: "Success of Failure", depth: "case", status: "live", order: 7,
      url: "work/success-of-failure/index.html",
      image: "work/success-of-failure/images/mockup-5-slides.jpg",
      tags: ["learning", "design", "events"],
      caption: "A professional development session that put faculty through the struggle it taught, with puzzles and movement.",
      summary: "Failure as the Goal: a professional development session for community college faculty on why struggle builds learning. It was designed so attendees felt every idea before we named it. I designed the session, the slides, the puzzles and the takeaway cards, and co-presented with a certified personal trainer.",
      base: "work/success-of-failure/images/",
      hero: "mockup-5-slides.jpg", heroSize: "2400 × 1600", heroRatio: "3x2",
      heroAlt: "Slides from the Failure as the Goal presentation, with the title slide at the center.",
      meta: [
        { label: "Role", value: "Concept, instructional design, presentation design, co-presenter" },
        { label: "Audience", value: "Community college faculty and staff" },
        { label: "Partner", value: "Brian Clark, certified personal trainer, FTCC Fitness Center" }
      ],
      stats: [
        { num: "5+", label: "attendees joined the campus fitness center afterward" },
        { num: "3", label: "puzzle rounds, each harder than the last" },
        { num: "2", label: "takeaway card versions for two audiences" }
      ],
      story: [
        { id: "overview",
          text: "When students tell me “This is too hard!” I say, “You’re welcome.” Lifting to failure in the gym changed how I teach: growth comes from enough challenge with enough support, the same way a spotter lets you push past what you could do alone.",
          columns: [
            { label: "Problem", heading: "PD that checks a box",
              text: "Faculty are burnt out on required professional development where they sit, listen and forget. I wanted a session that would actually be useful and change how they teach." },
            { label: "Solution", heading: "A session built like a workout",
              text: "Puzzles that get harder each round, movement everyone can do, the science behind both, and a reflection after every challenge. Attendees lived the ideas they could take back to their classrooms." },
            { label: "Results", heading: "“The best PD I’ve attended”",
              text: "Several attendees said so. One instructor applied the takeaways in their course, with positive feedback from students, and at least five attendees joined the campus fitness center." }
          ] },

        { id: "idea", heading: "From the gym to the classroom", tags: ["learning"],
          text: [
            "I noticed the principles that build muscle also describe good learning: progressive overload, pushing to failure, and rest before the next challenge. I turned that into a proposal and brought in my trainer, Brian Clark, who knows what is actually happening in the body and brain.",
            "Together we built a session with real science behind it, and I turned it into a learning experience: the structure, the activities, the slides and the delivery.",
            "The session had a second, quieter goal: show employees the value of investing in themselves at the campus fitness center, where Brian trains."
          ],
          images: [
            { file: "presenting-with-brian.jpg", caption: "Co-presenting with Brian Clark: the science behind the struggle.", alt: "Jennifer Fisher and Brian Clark presenting in front of a slide about physical activity's impact on the body.", ratio: "3x2" }
          ] },

        { id: "structure", heading: "Designed to model what it teaches", tags: ["learning", "events"],
          text: "The session itself is progressive overload. Each cycle adds load, then gives attendees time to recover and reflect.",
          bullets: [
            "**Think:** a round of rebus puzzles, harder each time, followed by quick reflection: thumbs up, a show of hands, one word to describe how it felt.",
            "**Learn:** the science in short doses: endorphins, BDNF, neuroplasticity, and how the brain adapts to challenge.",
            "**Move:** partner challenges that work from a seat or a table: an isometric arm press, calf raises to failure, and a time-under-tension hold that adds difficulty in levels.",
            "**Reflect:** every challenge ends with the same questions a student faces: When did you want to quit? What changed the second time?",
            "**Commit:** attendees write one area where they will embrace productive struggle, and share it with a partner."
          ],
          images: [
            { file: "presenting-1.jpg", caption: "The science in short doses.", alt: "Jennifer Fisher presenting a slide titled Your Brain on Exercise.", ratio: "3x2" },
            { file: "presenting-2.jpg", caption: "Movement is part of the lesson, not a break from it.", alt: "Jennifer Fisher presenting in front of a slide titled The Mind-Body Connection.", ratio: "3x2" }
          ] },

        { id: "puzzles", heading: "Custom rebus puzzles", tags: ["design", "learning"],
          text: "I designed every puzzle in the deck, and originated at least half to fit the theme, like “Time Under Tension” and “Work Out.” Each round gets harder, so attendees feel themselves improve as the challenge grows.",
          images: [
            { file: "mockup-7-slides.jpg", caption: "More of the deck: the science, the puzzles and the challenges.", alt: "Seven slides from the presentation, including a rebus puzzle round and the time-under-tension challenge.", ratio: "4x3" }
          ] },

        { id: "cards", heading: "“Congratulations! You failed!”", tags: ["design"],
          text: "Every attendee left with a takeaway card. I made two fronts for two audiences: a party version, and an error message for the programmers in the room. The shared back links to the presentation and invites attendees to start training at the campus fitness center.",
          images: [
            { file: "failure-cards.jpg", caption: "Two fronts, one back: celebration and a “Success!” error message.", alt: "Takeaway card mockups: a Congratulations You Failed front, an error-message front, and the back with a QR code.", ratio: "3x2" }
          ] },

        { id: "impact", heading: "What stayed with people", tags: ["learning"],
          bullets: [
            "**Several attendees** called it the best professional development they had attended.",
            "**It reached students:** one instructor applied the takeaways in their course and got positive feedback from students.",
            "**It grew the fitness center:** at least five attendees joined in the 8 to 12 months after the session, so the quieter recruitment goal worked too.",
            "**It reached the gym:** about nine months later, an attendee stopped me at a social event to tell me they had failed many times at the gym since the session, and it pushed them to work harder."
          ],
          quote: { text: "I just had to tell you! I’ve FAILED so many times at the gym since your presentation!", by: "Attendee, about nine months later" } }
      ] },

    /* ============================ 8 ============================ */
    { id: "design-workbook", title: "Design planning workbook", depth: "case", status: "live", order: 8,
      url: "work/design-workbook/index.html",
      tags: ["publication", "learning", "design"],
      caption: "A 60+ page ideation and creative process workbook for the capstone course.",
      summary: "A 60+ page workbook that walks capstone students through ideation and creative planning, like a real agency process.",
      meta: [
        { label: "Course", value: "Graphic Design IV (capstone)" },
        { label: "Role", value: "Author and designer" },
        { label: "Pages", value: "60+" }
      ],
      story: [
        { id: "why", heading: "Why it exists", tags: ["learning"],
          text: "TODO: one or two lines on the problem the workbook solves for students." },
        { id: "inside", heading: "Inside", tags: ["publication", "design"],
          text: "TODO: the main sections, in a few words each.",
          images: [
            { file: "wb-cover.jpg", caption: "Cover.", alt: "TODO", ratio: "letter" },
            { file: "wb-spread-1.jpg", caption: "TODO", alt: "TODO", ratio: "16x9" },
            { file: "wb-spread-2.jpg", caption: "TODO", alt: "TODO", ratio: "16x9" }
          ] }
      ] },

    /* ============================ 9 ============================ */
    { id: "publishing", title: "Book design and publishing", depth: "case", status: "live", order: 9,
      url: "work/publishing/index.html",
      tags: ["publication", "type", "design"],
      caption: "Books for publisher Rex Gemma, up to 600+ pages, plus my own picture book.",
      summary: "Book design for publisher Rex Gemma, from a 600+ page medical reference to a coloring book, plus a picture book of my own.",
      stats: [
        { num: "4", label: "Rex Gemma books" },
        { num: "600+", label: "pages in the largest" }
      ],
      story: [
        { id: "rex-gemma", heading: "Rex Gemma", tags: ["publication", "type"],
          text: "Shown as select spreads, with links to where each book is sold.",
          bullets: [
            "**The Psych Book:** a 600+ page medical reference. TODO: Amazon link",
            "**Color Me Cheeky:** a coloring book. TODO: Amazon link",
            "**2 Lives on Lesson:** TODO: one line and Amazon link",
            "**The 5 Eating Traps:** an 18-chapter book, in print and as a reflowable Kindle ebook. TODO: Amazon link"
          ],
          images: [
            { file: "pub-psych-book.jpg", caption: "The Psych Book.", alt: "TODO" },
            { file: "pub-color-me-cheeky.jpg", caption: "Color Me Cheeky.", alt: "TODO" },
            { file: "pub-2-lives.jpg", caption: "2 Lives on Lesson.", alt: "TODO" },
            { file: "pub-5-eating-traps.jpg", caption: "The 5 Eating Traps.", alt: "TODO" }
          ] },
        { id: "otter", heading: "You Otter Believe in Yourself", tags: ["publication", "ai", "design"],
          text: "My own picture book, written and designed as a gift for a friend. AI helped with the story and character art; I refined the images in Photoshop and laid it out in InDesign. Printed in hardcover, with publishing planned.",
          images: [
            { file: "otter-cover.jpg", caption: "The hardcover.", alt: "TODO" },
            { file: "otter-spread.jpg", caption: "A spread.", alt: "TODO", ratio: "16x9" }
          ] }
      ] },

    /* ==================== Ideas, hidden for now ==================== */
    { id: "ai-workflows", title: "AI workflows", depth: "case", status: "planned", order: 20,
      url: "work/ai-workflows/index.html", tags: ["ai", "ops"],
      caption: "A custom advising agent I trained and tested, plus tools I build with AI." },

    { id: "diploma-programs", title: "Three diploma programs", depth: "case", status: "planned", order: 21,
      url: "work/diploma-programs/index.html", tags: ["ops", "learning"],
      caption: "Instead of recruiting harder, I built programs for students who already trusted us." }
  ]
};
