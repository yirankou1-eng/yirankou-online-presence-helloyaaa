/**
 * Single source of truth for Yiran Kou's personal website.
 * Update novels, links, captions, or images here without touching layout code.
 */

// Bespoke painterly SVG fallbacks for the 3 AI-generated novel excerpt illustrations.
// If you save the high-res generated JPGs into assets/ai-illustrations/, they load automatically.
const aiFallbackSvgs = {
  perfectSunset: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3E2A4D"/>
          <stop offset="48%" stop-color="#C85B38"/>
          <stop offset="85%" stop-color="#F2B154"/>
          <stop offset="100%" stop-color="#FDE39A"/>
        </linearGradient>
        <radialGradient id="sun" cx="35%" cy="62%" r="32%">
          <stop offset="0%" stop-color="#FFF4C2"/>
          <stop offset="45%" stop-color="#F59E42" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#C85B38" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="#231D19"/>
      <rect x="46" y="40" width="350" height="440" rx="8" fill="url(#sky)"/>
      <circle cx="220" cy="340" r="130" fill="url(#sun)"/>
      <path d="M46 210 Q150 155 245 205 T396 185 L396 290 Q280 250 180 295 T46 265 Z" fill="#6F364C" opacity="0.52"/>
      <path d="M46 305 Q175 265 280 320 T396 295 L396 480 L46 480 Z" fill="#9E3F2C" opacity="0.34"/>
      <g stroke="#2C211B" stroke-width="10" fill="none">
        <rect x="46" y="40" width="350" height="440" rx="8"/>
        <line x1="221" y1="40" x2="221" y2="480"/>
        <line x1="46" y1="190" x2="396" y2="190"/>
        <line x1="46" y1="340" x2="396" y2="340"/>
      </g>
      <!-- Chalkboard with circular time proofs -->
      <rect x="444" y="66" width="310" height="360" rx="4" fill="#1F2524" stroke="#5D4433" stroke-width="14"/>
      <g stroke="#EDE6D6" fill="none" opacity="0.72">
        <circle cx="599" cy="246" r="102" stroke-width="2"/>
        <circle cx="599" cy="246" r="68" stroke-width="1.4" stroke-dasharray="6 5"/>
        <circle cx="599" cy="246" r="28" stroke-width="1.5"/>
        <circle cx="526" cy="175" r="34" stroke-width="1.2" opacity="0.55"/>
        <circle cx="672" cy="312" r="38" stroke-width="1.2" opacity="0.55"/>
        <line x1="478" y1="246" x2="720" y2="246" stroke-width="1" opacity="0.45"/>
        <line x1="599" y1="120" x2="599" y2="372" stroke-width="1" opacity="0.45"/>
      </g>
      <!-- Stacks of empty chalk boxes -->
      <rect x="36" y="480" width="728" height="24" fill="#3C291E"/>
      <g fill="#B99164" stroke="#5D4433" stroke-width="2">
        <rect x="74" y="454" width="42" height="26"/><rect x="74" y="428" width="42" height="26"/>
        <rect x="74" y="402" width="42" height="26"/><rect x="74" y="376" width="42" height="26"/>
        <rect x="122" y="454" width="42" height="26"/><rect x="122" y="428" width="42" height="26"/>
        <rect x="122" y="402" width="42" height="26"/>
        <rect x="170" y="454" width="42" height="26"/><rect x="170" y="428" width="42" height="26"/>
        <rect x="242" y="454" width="42" height="26"/><rect x="242" y="428" width="42" height="26"/>
        <rect x="290" y="454" width="42" height="26"/><rect x="290" y="428" width="42" height="26"/>
        <rect x="290" y="402" width="42" height="26"/>
      </g>
    </svg>
  `)}`,

  blackBackpack: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="cavern" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#171A1F"/>
          <stop offset="55%" stop-color="#293038"/>
          <stop offset="100%" stop-color="#141619"/>
        </linearGradient>
        <radialGradient id="tvGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#E8F1F2" stop-opacity="0.95"/>
          <stop offset="55%" stop-color="#8FA6AE" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#1F2429" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#cavern)"/>
      <!-- Misty cliff silhouette & dark backpack fold -->
      <path d="M0 0 L320 0 L245 210 L355 430 L0 600 Z" fill="#1F2326"/>
      <path d="M475 0 L800 0 L800 600 L540 440 L615 215 Z" fill="#14171A"/>
      <path d="M0 495 Q280 440 520 475 T800 455 L800 600 L0 600 Z" fill="#23282D"/>
      <!-- Water trickling down wall -->
      <g stroke="#B8CBD1" stroke-linecap="round" opacity="0.48">
        <line x1="150" y1="20" x2="178" y2="495" stroke-width="3"/>
        <line x1="190" y1="45" x2="215" y2="510" stroke-width="2"/>
        <line x1="230" y1="15" x2="248" y2="465" stroke-width="1.6"/>
        <line x1="410" y1="0" x2="385" y2="430" stroke-width="1.2" opacity="0.35"/>
        <line x1="465" y1="20" x2="440" y2="465" stroke-width="1.2" opacity="0.35"/>
        <line x1="595" y1="60" x2="572" y2="440" stroke-width="1.2" opacity="0.3"/>
      </g>
      <!-- Tiny sparrow on ledge -->
      <ellipse cx="294" cy="212" rx="14" ry="9" fill="#9A8975"/>
      <circle cx="305" cy="206" r="6" fill="#B6A58F"/>
      <!-- Old glowing TV in the rain -->
      <circle cx="578" cy="430" r="115" fill="url(#tvGlow)"/>
      <g transform="translate(505,368)">
        <line x1="52" y1="0" x2="28" y2="-40" stroke="#9AA5AC" stroke-width="2.5"/>
        <line x1="76" y1="0" x2="108" y2="-36" stroke="#9AA5AC" stroke-width="2.5"/>
        <rect x="0" y="0" width="144" height="106" rx="10" fill="#594334" stroke="#2D221B" stroke-width="4"/>
        <rect x="14" y="14" width="94" height="78" rx="8" fill="#DCE6E8"/>
        <circle cx="126" cy="34" r="6" fill="#2D221B"/>
        <circle cx="126" cy="56" r="6" fill="#2D221B"/>
      </g>
    </svg>
  `)}`,

  tannerCrowley: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs>
        <radialGradient id="sunBurst" cx="50%" cy="22%" r="48%">
          <stop offset="0%" stop-color="#FFF8D2"/>
          <stop offset="30%" stop-color="#F6B846"/>
          <stop offset="70%" stop-color="#A8381E" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#221816"/>
        </radialGradient>
        <linearGradient id="fire" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#8C1E14"/>
          <stop offset="50%" stop-color="#E56B24"/>
          <stop offset="100%" stop-color="#FFE184"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="#221816"/>
      <rect width="800" height="600" fill="url(#sunBurst)"/>
      <!-- Blinding Sun -->
      <circle cx="400" cy="132" r="52" fill="#FFF7D1"/>
      <g stroke="#F8D27A" stroke-width="4" opacity="0.65">
        <line x1="400" y1="24" x2="400" y2="245"/>
        <line x1="292" y1="132" x2="508" y2="132"/>
        <line x1="324" y1="56" x2="476" y2="208"/>
        <line x1="476" y1="56" x2="324" y2="208"/>
      </g>
      <!-- Parting Flames -->
      <path d="M120 530 Q180 310 265 255 Q295 360 330 530 Z" fill="url(#fire)" opacity="0.9"/>
      <path d="M680 530 Q620 310 535 255 Q505 360 470 530 Z" fill="url(#fire)" opacity="0.9"/>
      <path d="M220 540 Q310 385 400 335 Q490 385 580 540 Z" fill="#F29E38" opacity="0.45"/>
      <!-- Serene figure holding untouched diary -->
      <circle cx="400" cy="316" r="24" fill="#3B2B23"/>
      <path d="M358 518 L374 346 L426 346 L442 518 Z" fill="#4E3B2E"/>
      <rect x="378" y="382" width="44" height="56" rx="4" fill="#2A1E17" stroke="#E5C07B" stroke-width="2.5"/>
      <!-- Charred pyre logs -->
      <g stroke="#1C1412" stroke-width="18" stroke-linecap="round">
        <line x1="145" y1="536" x2="325" y2="494"/>
        <line x1="655" y1="536" x2="475" y2="494"/>
      </g>
    </svg>
  `)}`
};

window.SITE_DATA = {
  profile: {
    nameEn: "Yiran Kou",
    nameZh: "寇依然",
    mainHandle: "Kou Xiaoming",
    mainHandleZh: "寇小明",
    doubanHandle: "Ming Chenxi",
    doubanHandleZh: "鸣晨喜",
    emails: ["yirankou1@gmail.com", "3258785508@qq.com"],
    githubUrl: "https://github.com/yirankou1-eng",
    wishes: [
      "Publish a full-length novel",
      "Master as much knowledge and as many skills as possible",
      "Live an even more extraordinary life!"
    ]
  },

  writingPlatforms: [
    {
      id: "duyuedu",
      nameEn: "DuYueDu",
      nameZh: "独阅读",
      handleEn: "Kou Xiaoming",
      handleZh: "寇小明",
      url: "https://www.nkwwlkj.cn/reader/get_homepage_info/1451477",
      note: "Home to my psychological suspense and metafictional novella Perfect Sunset."
    },
    {
      id: "douban",
      nameEn: "Douban Read",
      nameZh: "豆瓣阅读",
      handleEn: "Ming Chenxi",
      handleZh: "鸣晨喜",
      url: "https://read.douban.com/author/64130914/?icn=from_author_block",
      note: "Where I publish absurd fables, stream-of-consciousness pieces, and satirical short fiction."
    }
  ],

  novels: [
    {
      id: "black-backpack",
      titleEn: "An Eternal Day Inside a Black Backpack",
      titleZh: "黑书包里永恒的一天",
      platformName: "Douban Read (豆瓣阅读)",
      status: "Completed · ~24,000 Chinese chars",
      statusPlan: "Published in full on Douban Read; not currently seeking a commercial contract.",
      genres: ["Absurd Fable", "Stream of Consciousness", "Psychological Fantasy"],
      url: "https://read.douban.com/ebook/732060221/",
      cover: null,
      coverCaption: null,
      blurb:
        "I am imprisoned forever inside a black backpack—impossibly vast, impossibly dark, and utterly solitary. A flashlight, a faucet, and a pickaxe keep me faithful company as we set out from a gate leaking a sliver of light, climbing a slope that never ends.",
      overview:
        "Told in a trapped first-person voice, this absurd fable follows a self-styled artist who wakes inside an endless expanse of black fabric and learns he can only escape by guessing the backpack's owner. Alongside fellow captives objectified as tools—a light-bulb \"writer,\" a blond-haired \"faucet,\" and a one-armed \"pickaxe\"—he climbs through hunger, storm, and fleeting signals from an old television, only to step through a door of light into another endless corridor. The story explores how setbacks can harden into self-enclosed obsessions—preferring a dramatic trap over an unscripted everyday life.",
      excerpt: [
        "As if answering my enchanting imagination, I felt the wall grow damp, droplets trickling down its surface. Clear fresh water. Maybe rain from the outside world has seeped in, I thought, and kissed the wall. The water soaked my lips, easing the tearing pain for a moment as the metallic taste of iron from my wounds washed into my mouth. I stretched out my tongue and gently licked the wall, imagining it was dawn dew.",
        "The taste cleared; my throat grew moist; vitality returned to me. I was still hungry, yet no longer quite so thirsty. Ah, water—the source of life. Dopamine raced cheerfully through my brain. For a split second I thought I could see again: a smooth, grey-brown rock face before me, crowned with grass and wildflowers, the water carrying the scent of earth and a faint, crystal-clear sweetness of blossoms. I saw a misty grey sky, heard thunder, and spotted a sparrow taking shelter under the eaves.",
        "I had touched the outside world for real—I embraced its water, I embraced a waterfall of freedom. Pressed against the wall, soaked through, I did not feel cold at all. What I saw were radiators and blankets. Drop by drop, water fell from the ceiling of the space—onto my head, onto the slope, down into the abyss. The rain grew heavier; the black backpack was drenched. Rain poured over the television set. Rain drowned everything."
      ],
      aiIllustration: {
        src: "assets/ai-illustrations/black-backpack-excerpt.jpg",
        fallbackSrc: aiFallbackSvgs.blackBackpack,
        caption: "Rain seeping down a dark cavernous wall toward a faintly glowing vintage television."
      },
      defaultOpenExcerpt: true
    },
    {
      id: "perfect-sunset",
      titleEn: "Perfect Sunset",
      titleZh: "完美日落",
      platformName: "DuYueDu (独阅读)",
      status: "Completing ~Dec 28 · ~41,000 Chinese chars",
      statusPlan: "Planning further polish in 2027 toward a publishing contract or a novella collection.",
      genres: ["Psychological Suspense", "Dark Humor", "Metafiction (元小说)"],
      url: "https://www.nkwwlkj.cn/book/book_detail/100190268",
      cover: "作者和作品信息/完美日落电子书封.jpg",
      coverCaption: "E-book Cover for Perfect Sunset",
      blurb:
        "An arrogant philosopher attempts to bend time end-to-end into a perfect circle, locking the world into a single repeating day where the sunset never falls. Determined to eliminate every \"variable\" from his experiment, he steps onto an uncontrollable road of crime and flight. From that day on, a mire of guilt drags him steadily toward ruin as his dream shatters layer by layer—yet the philosopher will never stop.",
      overview:
        "Laced with dark humor, absurdity, and a nested story-within-a-story structure, the novella follows self-proclaimed \"philosopher\" Chen Weiming from institutionalization and violent flight to hallucinatory therapy and a fatal end in a field of flowers—contrasted against Detective Li Qi and a Western writer named \"Mr. Fitzgerald\" whose own romance titled Perfect Sunset mirrors circular versus linear time. At its core, Chen embodies wounded pride: someone who would rather become a notoriety-seeking \"madman\" than accept being ordinary.",
      excerpt: [
        "Purple, orange, and gold clouds suddenly surged across the sky to meet his gaze, crashing in fiery waves against the warm setting sun. \"If only I could preserve this sunset,\" Chen Weiming sighed. \"Night would never fall; sunset would flow straight into sunrise in a perfect circle. Humanity would gain endless time—scholars would never race against deadlines, and the gravely ill would never fear failing to wake tomorrow…\"",
        "How many days had it been? How many times had he written the proof across this chalkboard? Yet he could not stop; if he stopped, the loop would break and time would snap back into a straight line. Expressionless, he plucked two strands of his own hair. Hair and beard were linear too—even though he repeated his proof every day, they never reset at dawn. They only grew longer, marching toward the end of time. All he could do was pull them out to complete the cycle.",
        "Sixteen empty chalk boxes, and still counting. When the number reached twenty-four, he threw them outside the door to complete the loop, just like a perfect clock."
      ],
      aiIllustration: {
        src: "assets/ai-illustrations/perfect-sunset-excerpt.jpg",
        fallbackSrc: aiFallbackSvgs.perfectSunset,
        caption: "Circular proofs on a chalkboard and empty chalk boxes lined beneath a surging sunset."
      },
      defaultOpenExcerpt: false
    },
    {
      id: "tanner-crowley",
      titleEn: "The Devout Believer Tanner Crowley",
      titleZh: "忠诚的信徒坦纳·克劳利",
      platformName: "Douban Read (豆瓣阅读)",
      status: "Completed · ~5,000 Chinese chars",
      statusPlan: "Published in full on Douban Read; not currently seeking a commercial contract.",
      genres: ["Religious Satire", "Metanarrative (元叙事)", "Short Fiction"],
      url: "https://read.douban.com/reader/essay/830061786/",
      cover: null,
      coverCaption: null,
      blurb:
        "To defend his faith, Tanner Crowley persecutes his heretic younger brother—only to find himself haunted by a devil ever after.",
      overview:
        "A satirical short story framed as a metanarrative whose narrator openly deconstructs and rewrites sacred scripture in real time. Once a zealot of the Sun Cult who denounced his brother Rory to the stake, capital scholar Tanner Crowley later turns toward materialism after a mundane physical explanation breaks his nightmares—only to end up bound to the pyre himself. By setting the canon's \"miraculous redemption\" beside a darker revision, the tale examines how fear and shifting loyalties continually rewrite the past.",
      excerpt: [
        "Tanner laughed wildly and mocked everything—calling the Sun burning dung on the prairie, Truth the eggs of fools, the King a thief of fine silk, and the Prince a bastard born of the Queen and the Pope. \"The Sun casts its gaze in every year divisible by seven,\" Tanner sneered. \"Have you ever seen it, you bastards?\"",
        "What followed is known by heart to every follower of the Sun—\"utterly true, utterly sacred.\" Reading from the canon, the narrator paraphrases it thus: no one expected a miracle. The impostors burst into flame, shrieking like livestock. Never had the Sun shone so blindingly. The devil stepped through the fire—revealed as the god's apostle, bearing peace and solace—and freed Tanner from the stake. Ungrateful and terrified, Tanner hurled stones at the apostle's head. Unmoved, the apostle opened his arms, embraced the teacher, and ended his endless guilt and torment with a dagger.",
        "Yet the narrator believes the canon was not wholly honest here, embellishing details for moral instruction—and so writes a better ending instead. The devil stepped through the fire; Tanner had to look up at him, the diary in his hands scorched yet untouched. Tanner's coat had turned to char, fused to his skin as he was carried out of the flames. \"Let me look at you,\" Tanner sighed. The child stepped closer and let Tanner gently stroke his cheek. \"My name is Rory,\" the child said. \"I know,\" Tanner replied—and then took his own life with a blade."
      ],
      aiIllustration: {
        src: "assets/ai-illustrations/tanner-crowley-excerpt.jpg",
        fallbackSrc: aiFallbackSvgs.tannerCrowley,
        caption: "Beneath a scorching sun, a serene figure carrying an untouched diary steps through the pyre."
      },
      defaultOpenExcerpt: false
    }
  ],

  writingPhotos: [
    {
      src: "作者和作品信息/写作相关图片/对自己小说竖大拇指的图片.jpg",
      caption: "Giving a Thumbs-Up to My Own Novel"
    },
    {
      src: "作者和作品信息/写作相关图片/作家助手的图片.jpg",
      caption: "Inside the Writer's Assistant App (作家助手)"
    },
    {
      src: "作者和作品信息/写作相关图片/部分早期被拒稿的通知截图.jpg",
      caption: "Screenshots of Early Rejection Notices"
    }
  ],

  githubProjects: [
    {
      name: "The Library of Babel",
      nameZh: "通天塔图书馆",
      category: "Web Game · Borges Tribute",
      url: "https://yirankou1-eng.github.io/BabelLibrary/",
      screenshot: "github信息/通天塔图书馆界面.png",
      screenshotCaption: "The Library of Babel — Interface",
      description:
        "My first multi-feature front-end game experiment, paying tribute to my favorite author Jorge Luis Borges. Explore chaotic bookshelves to hunt for meaningful sentences, plus a playful side mode for solo-vs-AI or online multiplayer card duels. Built early in my AI-coding journey—expect quirky spaghetti code and a minor card-battle fairness bug."
    },
    {
      name: "Aqua Rush",
      nameZh: null,
      category: "3D Racing · Motion Controls",
      url: "https://aqua-rush-gp.yirankou1.workers.dev/",
      screenshot: "github信息/Aqua Rush界面.png",
      screenshotCaption: "Aqua Rush — Interface",
      description:
        "A 3D speedboat racing game with three scenic maps, solo races against three AI boats, and online multiplayer for up to three friends (a bit laggier without a paid server). Features mobile tilt-to-steer controls—a tribute to a motion-controlled boat racer I loved playing with my dad as a kid."
    },
    {
      name: "ToolBox",
      nameZh: null,
      category: "Browser Utility · PDF",
      url: "https://yirankou1-eng.github.io/ToolBox/",
      screenshot: "github信息/ToolBox界面.png",
      screenshotCaption: "ToolBox — Interface",
      description:
        "A clean, no-nonsense browser toolbox for splitting and merging PDFs, extracting images from PDF files, and handling quick document tasks."
    }
  ],

  artworks: [
    {
      title: "Painting No. 1",
      medium: "Impasto (厚涂)",
      src: "板绘（均未在社交平台展示）/画作1.jpg"
    },
    {
      title: "Painting No. 2",
      medium: "Impasto (厚涂)",
      src: "板绘（均未在社交平台展示）/画作2.jpg"
    },
    {
      title: "Painting No. 3",
      medium: "Impasto (厚涂)",
      src: "板绘（均未在社交平台展示）/画作3.jpg"
    },
    {
      title: "Painting No. 4",
      medium: "Impasto (厚涂)",
      src: "板绘（均未在社交平台展示）/画作4.jpg"
    }
  ],

  snapshots: [
    {
      src: "更多信息/相册/我在多数平台的头像.png",
      caption: "My Avatar Across Most Platforms"
    },
    {
      src: "更多信息/相册/我画的头像.jpg",
      caption: "An Avatar I Painted Myself"
    },
    {
      src: "更多信息/相册/拿着蛋糕的奇怪人类.jpg",
      caption: "A Strange Human Holding a Cake"
    },
    {
      src: "更多信息/相册/我把印有化学实验室封口膜图案的毯子当外套穿.jpg",
      caption: "Wearing a Parafilm-Printed Blanket as a Coat"
    },
    {
      src: "更多信息/相册/蛇塑我的同学并为他捏黏土.jpg",
      caption: "Turning My Classmate into a Snake Persona & Sculpting Him in Clay"
    },
    {
      src: "更多信息/相册/甜味的泡面，最后吃完了.jpg",
      caption: "Sweet-Flavored Instant Noodles (Finished Every Bite)"
    },
    {
      src: "更多信息/相册/红豆薏米水里面长的菌.jpg",
      caption: "Mold Growing Inside Red Bean & Job's Tears Tea"
    },
    {
      src: "更多信息/相册/我画的鸡.jpg",
      caption: "A Chicken I Drew"
    }
  ]
};
