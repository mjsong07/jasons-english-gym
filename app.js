function youtubeMedia({ id, title, shortTitle, caption, tags, kind = "video" }) {
  return {
    id,
    title,
    shortTitle: shortTitle || title,
    caption,
    tags,
    kind,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    videoUrl: `https://www.youtube.com/watch?v=${id}`
  };
}

function imageMedia({ id, title, shortTitle, image, sourceUrl, caption, tags, imageFit = "contain" }) {
  return {
    id,
    title,
    shortTitle: shortTitle || title,
    caption,
    tags,
    imageFit,
    kind: "image",
    thumbnail: image,
    sourceUrl
  };
}

const mediaPools = {
  workScenes: [
    imageMedia({
      id: "vue-sfc",
      title: "Vue Single-File Component",
      shortTitle: "Vue component",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vue.js_Logo_2.svg",
      sourceUrl: "https://vuejs.org/guide/scaling-up/sfc",
      imageFit: "contain",
      caption: "Vue 官方文档里的 SFC 思路：把 template、logic、style 封装在一个 .vue 文件里。",
      tags: ["Vue 3", "SFC", "component", ".vue"]
    }),
    imageMedia({
      id: "vite-dev",
      title: "Vite Dev Server",
      shortTitle: "Vite",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vitejs-logo.svg",
      sourceUrl: "https://vite.dev/guide/",
      imageFit: "contain",
      caption: "Vite 场景：本地开发、HMR、build、preview 都是前端英语高频输入。",
      tags: ["Vite", "dev server", "build", "HMR"]
    }),
    imageMedia({
      id: "element-plus-form",
      title: "Element Plus Form",
      shortTitle: "Element Plus form",
      image: "https://element-plus.org/images/element-plus-logo.svg",
      sourceUrl: "https://element-plus.org/zh-CN/component/form.html",
      imageFit: "contain",
      caption: "Element Plus 表单：validation、field、submit、reset 是日常联调词。",
      tags: ["Element Plus", "form", "validation", "field"]
    }),
    imageMedia({
      id: "element-plus-table",
      title: "Element Plus Table",
      shortTitle: "Element Plus table",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
      sourceUrl: "https://element-plus.org/zh-CN/component/table",
      caption: "Element Plus 表格：column、row、render、response data 都很适合工作口语。",
      tags: ["Element Plus", "table", "row", "column"]
    }),
    imageMedia({
      id: "typescript",
      title: "TypeScript",
      shortTitle: "TypeScript",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Typescript_logo_2020.svg",
      sourceUrl: "https://www.typescriptlang.org/",
      imageFit: "contain",
      caption: "TypeScript 场景：type、interface、error message 是前端排查常用词。",
      tags: ["TypeScript", "type", "interface", "error"]
    }),
    imageMedia({
      id: "git-branch",
      title: "Git Branch",
      shortTitle: "Git branch",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Git-logo.svg",
      sourceUrl: "https://git-scm.com/",
      imageFit: "contain",
      caption: "Git 场景：branch、commit、merge、conflict 适合练工作复述。",
      tags: ["Git", "branch", "commit", "merge"]
    }),
    imageMedia({
      id: "node-runtime",
      title: "Node.js Runtime",
      shortTitle: "Node.js",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Node.js_logo.svg",
      sourceUrl: "https://nodejs.org/",
      imageFit: "contain",
      caption: "Node.js 场景：依赖安装、脚本运行、本地服务都能转成英语句子。",
      tags: ["Node.js", "script", "runtime", "package"]
    }),
    imageMedia({
      id: "html-layout",
      title: "HTML Layout",
      shortTitle: "HTML layout",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/HTML5_logo_and_wordmark.svg",
      sourceUrl: "https://developer.mozilla.org/en-US/docs/Web/HTML",
      imageFit: "contain",
      caption: "HTML 场景：structure、button、input、section 是页面表达基础。",
      tags: ["HTML", "structure", "button", "input"]
    }),
    imageMedia({
      id: "css-layout",
      title: "CSS Layout",
      shortTitle: "CSS layout",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/CSS3_logo_and_wordmark.svg",
      sourceUrl: "https://developer.mozilla.org/en-US/docs/Web/CSS",
      imageFit: "contain",
      caption: "CSS 场景：layout、align、spacing、responsive 都是你工作里最常讲的词。",
      tags: ["CSS", "layout", "align", "responsive"]
    })
  ],
  shenzhenLife: [
    imageMedia({
      id: "shenzhen-skyline",
      title: "Shenzhen Skyline",
      shortTitle: "Shenzhen skyline",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Skyline_of_Shenzhen.jpg?width=900",
      sourceUrl: "https://en.wikipedia.org/wiki/Shenzhen",
      caption: "深圳城市天际线：练 in Shenzhen、city、skyline、downtown。",
      tags: ["Shenzhen", "skyline", "city", "downtown"]
    }),
    imageMedia({
      id: "shenzhen-metro",
      title: "Shenzhen Metro",
      shortTitle: "Shenzhen Metro",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shenzhen_Metro_Line_7_Train_20170402.jpg?width=900",
      sourceUrl: "https://en.wikipedia.org/wiki/Shenzhen_Metro",
      caption: "深圳地铁：通勤题可以练 metro、rush hour、crowded、station。",
      tags: ["metro", "rush hour", "station", "commute"]
    }),
    imageMedia({
      id: "civic-center",
      title: "Shenzhen Civic Center",
      shortTitle: "Civic Center",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shenzhen_Civic_Center-20110101-RM-124837.jpg?width=900",
      sourceUrl: "https://en.wikipedia.org/wiki/Civic_Center_(Shenzhen)",
      caption: "市民中心：适合练 landmark、building、weekend、walk around。",
      tags: ["Civic Center", "landmark", "building", "weekend"]
    }),
    imageMedia({
      id: "ping-an",
      title: "Ping An Finance Center",
      shortTitle: "Ping An Finance Center",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/PING_AN_FINANCE_CENTER%2C_SHENZHEN.jpg?width=900",
      sourceUrl: "https://en.wikipedia.org/wiki/Ping_An_Finance_Centre",
      caption: "平安金融中心：可以练 skyscraper、tall building、view、Futian。",
      tags: ["Ping An", "skyscraper", "Futian", "view"]
    }),
    imageMedia({
      id: "oct-loft",
      title: "OCT-LOFT Shenzhen",
      shortTitle: "OCT-LOFT",
      image: "https://commons.wikimedia.org/wiki/Special:FilePath/OCT_LOFT%2C_SHENZHEN.jpg?width=900",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:OCT_LOFT,_SHENZHEN.jpg",
      caption: "华侨城创意园：咖啡、书店、展览、周末散步都能变成英语。",
      tags: ["OCT-LOFT", "coffee", "bookshop", "weekend"]
    }),
    imageMedia({
      id: "huaqiangbei",
      title: "Huaqiangbei",
      shortTitle: "Huaqiangbei",
      image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80",
      sourceUrl: "https://commons.wikimedia.org/wiki/Category:Huaqiangbei_Subdistrict",
      caption: "华强北电子街语境：buy parts、repair、screen、cable 都很实用。",
      tags: ["Huaqiangbei", "electronics", "repair", "parts"]
    }),
    imageMedia({
      id: "coffee-shop",
      title: "Coffee Shop",
      shortTitle: "coffee shop",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
      sourceUrl: "https://www.shenzhendecoded.com/en/guides/oct-loft-shenzhen",
      caption: "咖啡店场景：order coffee、work for an hour、take a break。",
      tags: ["coffee", "order", "break", "work"]
    }),
    imageMedia({
      id: "rainy-day",
      title: "Rainy Day in Shenzhen",
      shortTitle: "rainy day",
      image: "https://images.unsplash.com/photo-1519692933481-e162a57d6721?auto=format&fit=crop&w=900&q=80",
      sourceUrl: "https://en.wikipedia.org/wiki/Shenzhen",
      caption: "深圳雨天：练 rainy、humid、umbrella、weather forecast。",
      tags: ["rainy", "humid", "umbrella", "weather"]
    }),
    imageMedia({
      id: "after-work",
      title: "After Work",
      shortTitle: "after work",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
      sourceUrl: "https://en.wikipedia.org/wiki/Shenzhen",
      caption: "下班后复盘：after work、practice English、take notes。",
      tags: ["after work", "practice", "notes", "routine"]
    })
  ],
  chaoshanHome: [],
  tvbNostalgia: [
    youtubeMedia({
      id: "UL_F6L1tSAM",
      title: "Sailor Moon",
      shortTitle: "Sailor Moon",
      caption: "《美少女战士》是很多 90 后/80 后熟悉的动画输入，适合练 cartoon、hero、episode。",
      tags: ["Sailor Moon", "anime", "cartoon", "episode"]
    }),
    youtubeMedia({
      id: "ghjF37V1cW0",
      title: "Doraemon",
      shortTitle: "Doraemon",
      caption: "《叮当/多啦A梦》是香港童年常见动画语境，适合练 gadget、friend、cartoon。",
      tags: ["Doraemon", "cartoon", "gadget", "friend"]
    }),
    youtubeMedia({
      id: "l4nP-Zm9YAs",
      title: "Slam Dunk",
      shortTitle: "Slam Dunk",
      caption: "《灌篮高手》代表 90 年代篮球动画记忆，适合练 basketball、team、practice。",
      tags: ["Slam Dunk", "basketball", "team", "practice"]
    }),
    youtubeMedia({
      id: "OSgGsTnKZ-Y",
      title: "Dragon Ball Z",
      shortTitle: "Dragon Ball Z",
      caption: "《龙珠 Z》是 90 年代热血动画代表，适合练 power、fight、character。",
      tags: ["Dragon Ball Z", "anime", "fight", "power"]
    }),
    youtubeMedia({
      id: "YnW8jNVeTCE",
      title: "The Legend of the Condor Heroes",
      shortTitle: "Condor Heroes",
      caption: "TVB 金庸武侠剧场景，适合练 martial arts drama、character、story。",
      tags: ["TVB", "martial arts", "Jin Yong", "character"]
    }),
    youtubeMedia({
      id: "PUr2lROdZ1o",
      title: "The Greed of Man",
      shortTitle: "The Greed of Man",
      caption: "《大时代》是 1992 年 TVB 商战剧，很适合练 classic drama、stock market、episode。",
      tags: ["TVB", "The Greed of Man", "1992", "drama"]
    }),
    youtubeMedia({
      id: "AJ1tGi0gpbA",
      title: "The File of Justice V",
      shortTitle: "The File of Justice",
      caption: "《壹号皇庭》系列是 90 年代 TVB 法律剧，适合练 legal drama、case、court。",
      tags: ["TVB", "File of Justice", "legal drama", "case"]
    }),
    youtubeMedia({
      id: "CsCPE-Z3QYQ",
      title: "Healing Hands",
      shortTitle: "Healing Hands",
      caption: "《妙手仁心》是 1998 年 TVB 医务剧，适合练 medical drama、doctor、hospital。",
      tags: ["TVB", "Healing Hands", "medical drama", "hospital"]
    }),
    youtubeMedia({
      id: "J4iecLiilTg",
      title: "Detective Investigation Files",
      shortTitle: "Detective Investigation Files",
      caption: "《刑事侦缉档案》是 90 年代刑侦剧，适合练 detective、case、clue。",
      tags: ["TVB", "detective", "case", "clue"]
    })
  ],
  arcadeClassics: [
    youtubeMedia({
      id: "3GNl5j58hpo",
      title: "KOF XV",
      shortTitle: "KOF",
      caption: "KOF 延续了 90 年代 SNK 格斗游戏记忆，适合练 combo、round、match。",
      tags: ["KOF", "fighting game", "combo", "round"]
    }),
    youtubeMedia({
      id: "vpUXoCqD6GM",
      title: "Street Fighter 30th Anniversary Collection",
      shortTitle: "Street Fighter",
      caption: "Street Fighter II 带起 90 年代格斗热，适合练 character、round、combo。",
      tags: ["Street Fighter", "arcade", "round", "combo"]
    }),
    youtubeMedia({
      id: "07FdDRbdurg",
      title: "TEKKEN 8",
      shortTitle: "Tekken",
      caption: "Tekken 代表 3D 格斗游戏传统，适合练 3D fighter、character、combo。",
      tags: ["Tekken", "3D fighter", "combo", "character"]
    }),
    youtubeMedia({
      id: "NMy8aiomKxY",
      title: "Contra: Operation Galuga",
      shortTitle: "Contra",
      caption: "Contra 是横版动作记忆，适合练 action game、mission、boss。",
      tags: ["Contra", "action game", "mission", "boss"]
    }),
    youtubeMedia({
      id: "UoTams2yc0s",
      title: "Mortal Kombat 11",
      shortTitle: "Mortal Kombat",
      caption: "Mortal Kombat 是 90 年代格斗游戏代表，适合练 fighting game、move、match。",
      tags: ["Mortal Kombat", "fighting", "move", "match"]
    }),
    youtubeMedia({
      id: "OhIAIEH-dL4",
      title: "Metal Slug Tactics",
      shortTitle: "Metal Slug",
      caption: "Metal Slug 是 1996 年后街机厅很有记忆点的像素动作系列。",
      tags: ["Metal Slug", "run-and-gun", "pixel art", "arcade"]
    }),
    youtubeMedia({
      id: "hcMSEPkDo_8",
      title: "Mega Man 11",
      shortTitle: "Mega Man",
      caption: "Mega Man 延续洛克人动作平台传统，适合练 level、boss、weapon。",
      tags: ["Mega Man", "platformer", "level", "boss"]
    }),
    youtubeMedia({
      id: "ChN6AjsLORY",
      title: "Virtua Fighter 5 Ultimate Showdown",
      shortTitle: "Virtua Fighter",
      caption: "Virtua Fighter 是 90 年代 3D 格斗开创者之一，适合练 guard、move、fighter。",
      tags: ["Virtua Fighter", "3D fighter", "guard", "move"]
    }),
    youtubeMedia({
      id: "d7bTqXPFNug",
      title: "Time Crisis 5",
      shortTitle: "Time Crisis",
      caption: "Time Crisis 延续 90 年代光枪街机传统，适合练 shooter、cover、mission。",
      tags: ["Time Crisis", "light-gun", "shooter", "mission"]
    })
  ],
  consoleClassics: [
    youtubeMedia({
      id: "_-KAU3bK1Y8",
      title: "Game Boy & Game Boy Advance on Nintendo Switch Online",
      shortTitle: "Game Boy",
      caption: "Game Boy 是掌机记忆核心，适合练 handheld console、classic games。",
      tags: ["Game Boy", "handheld", "console", "classic"]
    }),
    youtubeMedia({
      id: "PFVL6t8IHE8",
      title: "Tetris Effect",
      shortTitle: "Tetris",
      caption: "Tetris 是 Game Boy 时代最有代表性的益智游戏之一。",
      tags: ["Tetris", "puzzle", "Game Boy", "classic"]
    }),
    youtubeMedia({
      id: "WP4R-wVeT9s",
      title: "Pokemon Red and Blue",
      shortTitle: "Pokemon Red and Blue",
      caption: "Pokemon Red/Blue 是 Game Boy 重要记忆，适合练 collect、trade、monster。",
      tags: ["Pokemon", "Game Boy", "collect", "trade"]
    }),
    youtubeMedia({
      id: "gZm5cXRShO4",
      title: "Super Mario Land 2",
      shortTitle: "Super Mario Land",
      caption: "Super Mario Land 是 Game Boy 平台动作游戏记忆，适合练 jump、level、platformer。",
      tags: ["Mario", "Game Boy", "level", "platformer"]
    }),
    youtubeMedia({
      id: "sz9QWTcbXYE",
      title: "Final Fantasy VII Remake",
      shortTitle: "Final Fantasy VII",
      caption: "Final Fantasy VII 是 PS1 代表 RPG 记忆，适合练 story、character、RPG。",
      tags: ["Final Fantasy VII", "PS1", "RPG", "story"]
    }),
    youtubeMedia({
      id: "oz-O74SmTSQ",
      title: "Gran Turismo 7",
      shortTitle: "Gran Turismo",
      caption: "Gran Turismo 是 PlayStation 代表赛车系列，适合练 racing game、track、car。",
      tags: ["Gran Turismo", "racing", "PlayStation", "track"]
    }),
    youtubeMedia({
      id: "oe0OmX9hINA",
      title: "God of War II",
      shortTitle: "God of War II",
      caption: "God of War II 是 PS2 动作游戏代表，适合练 combat、boss、series。",
      tags: ["God of War II", "PS2", "combat", "boss"]
    }),
    youtubeMedia({
      id: "qKogMfIAAkY",
      title: "God of War III Remastered",
      shortTitle: "God of War III",
      caption: "God of War III 延续战神系列大场面动作，适合练 boss fight、combat、story。",
      tags: ["God of War III", "PS3", "boss fight", "combat"]
    }),
    youtubeMedia({
      id: "ztmGYq8fHQc",
      title: "PlayStation Classic",
      shortTitle: "Tekken 3",
      caption: "Tekken 3 是 PS1 时代代表格斗游戏之一，适合练 fighting game、character、combo。",
      tags: ["Tekken 3", "PS1", "fighting", "combo"]
    })
  ],
  kidsListening: [
    youtubeMedia({
      id: "XALuDo7MDFY",
      title: "Peppa Pig: Returning Books To The Library",
      shortTitle: "Peppa Pig",
      caption: "小猪佩奇图书馆场景：适合练短句、日常动词和礼貌表达。",
      tags: ["Peppa Pig", "library", "daily English", "kids video"]
    }),
    youtubeMedia({
      id: "LWdh8dtEWII",
      title: "Maisy Mouse: Washing",
      shortTitle: "Maisy Mouse",
      caption: "小鼠波波日常动作场景：适合练 washing、clean、simple sentences。",
      tags: ["Maisy", "washing", "daily English", "kids video"]
    }),
    youtubeMedia({
      id: "z743VD-OvqE",
      title: "Zebra Cadabra",
      shortTitle: "Zebra Cadabra",
      caption: "斑马主题儿歌：适合练 animal words、rhythm、repeat。",
      tags: ["Zebra", "animal song", "rhythm", "repeat"],
      kind: "song"
    }),
    youtubeMedia({
      id: "XOnHtStmbCI",
      title: "Mickey Mouse Clubhouse: Mickey and Donald Have a Farm",
      shortTitle: "Mickey Mouse Clubhouse",
      caption: "迪士尼儿童动画：重复多、动作清楚，适合亲子磨耳朵。",
      tags: ["Disney Junior", "Mickey", "farm", "kids video"]
    }),
    youtubeMedia({
      id: "71h8MZshGSs",
      title: "ABC Song",
      shortTitle: "ABC Song",
      caption: "ABC 儿歌：适合练 alphabet、phonics、节奏跟读。",
      tags: ["ABC", "alphabet", "phonics", "kids song"],
      kind: "song"
    }),
    youtubeMedia({
      id: "uohBIITgOY0",
      title: "Octonauts: Rainforest Rescue",
      shortTitle: "Octonauts",
      caption: "海底小纵队探险场景：适合练 animals、rescue、clear language。",
      tags: ["Octonauts", "animals", "rescue", "episode"]
    }),
    youtubeMedia({
      id: "7n6_JhK2-ug",
      title: "Peppa Pig Tales: Evie's First Bike Ride",
      shortTitle: "Peppa Pig Tales",
      caption: "骑车主题儿童英语：适合练 ride a bike、try again、be careful。",
      tags: ["Peppa Pig", "bike", "try again", "kids video"]
    }),
    youtubeMedia({
      id: "wk4KHNJjpjQ",
      title: "Twinkle Twinkle Little Star",
      shortTitle: "Twinkle Twinkle",
      caption: "经典英文儿歌：适合练自然节奏和短句重复。",
      tags: ["nursery rhyme", "rhythm", "repeat", "kids song"],
      kind: "song"
    }),
    youtubeMedia({
      id: "Gvjn-Se37Os",
      title: "I Can Sing a Rainbow",
      shortTitle: "I Can Sing a Rainbow",
      caption: "颜色主题儿歌：适合练 color words、sing、rainbow。",
      tags: ["rainbow", "colors", "sing", "kids song"],
      kind: "song"
    })
  ],
  musicClassics: [
    imageMedia({
      id: "leslie-cheung",
      title: "Leslie Cheung",
      shortTitle: "张国荣",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Leslie_Cheung_in_Madame_Tussauds_Hong_Kong_%28cropped%29.jpg/960px-Leslie_Cheung_in_Madame_Tussauds_Hong_Kong_%28cropped%29.jpg",
      sourceUrl: "https://en.wikipedia.org/wiki/Leslie_Cheung",
      caption: "香港经典歌手：可以练 singer、classic song、memories。",
      tags: ["Hong Kong", "Cantopop", "Leslie Cheung", "classic"]
    }),
    imageMedia({
      id: "jacky-cheung",
      title: "Jacky Cheung",
      shortTitle: "张学友",
      image: "https://upload.wikimedia.org/wikipedia/commons/a/ab/JackyCheung2012.jpg",
      sourceUrl: "https://en.wikipedia.org/wiki/Jacky_Cheung",
      caption: "香港经典歌手：适合练 favorite singer、classic songs。",
      tags: ["Hong Kong", "Jacky Cheung", "Cantopop", "song"]
    }),
    imageMedia({
      id: "eason-chan",
      title: "Eason Chan",
      shortTitle: "陈奕迅",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/%E4%B8%8A%E6%B5%B7_%E5%92%AA%E5%92%95%E9%A2%81%E5%A5%96%E7%A4%BC%E7%BA%A2%E6%AF%AF_%281%29.jpg/960px-%E4%B8%8A%E6%B5%B7_%E5%92%AA%E5%92%95%E9%A2%81%E5%A5%96%E7%A4%BC%E7%BA%A2%E6%AF%AF_%281%29.jpg",
      sourceUrl: "https://en.wikipedia.org/wiki/Eason_Chan",
      caption: "香港歌手：用 K 歌、回忆和节奏练英语表达。",
      tags: ["Hong Kong", "Eason Chan", "Cantopop", "memory"]
    }),
    imageMedia({
      id: "teresa-teng",
      title: "Teresa Teng",
      shortTitle: "邓丽君",
      image: "https://upload.wikimedia.org/wikipedia/commons/c/c0/%E5%8F%B0%E4%B8%AD%E7%B8%A3%E5%A5%BD%E4%BA%BA%E5%A5%BD%E4%BA%8B%E4%BB%A3%E8%A1%A8%E8%81%AF%E8%AA%BC%E6%9C%83_%E9%84%A7%E9%BA%97%E5%90%9B.jpg",
      sourceUrl: "https://en.wikipedia.org/wiki/Teresa_Teng",
      caption: "台湾经典歌手：练 old memories、classic Mandarin song。",
      tags: ["Taiwan", "Teresa Teng", "classic", "Mandopop"]
    }),
    imageMedia({
      id: "jay-chou",
      title: "Jay Chou",
      shortTitle: "周杰伦",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Jay_Chou_in_Shanghai_2023_%284%29.jpg/960px-Jay_Chou_in_Shanghai_2023_%284%29.jpg",
      sourceUrl: "https://en.wikipedia.org/wiki/Jay_Chou",
      caption: "台湾歌手：适合练 melody、rhythm、favorite album。",
      tags: ["Taiwan", "Jay Chou", "Mandopop", "rhythm"]
    }),
    imageMedia({
      id: "jolin-tsai",
      title: "Jolin Tsai",
      shortTitle: "蔡依林",
      image: "https://upload.wikimedia.org/wikipedia/commons/e/eb/%E8%94%A1%E4%BE%9D%E6%9E%97%E5%87%BA%E5%B8%AD%E7%8E%8B%E5%9B%BD%E5%A4%A7%E5%B8%9D%E5%85%A8%E7%90%83%E5%B7%A1%E5%9B%9E%E8%B5%9B%E7%8E%B0%E5%9C%BA_cropped_%28cropped%29.jpg",
      sourceUrl: "https://en.wikipedia.org/wiki/Jolin_Tsai",
      caption: "台湾歌手：可以练 pop music、stage、dance rhythm。",
      tags: ["Taiwan", "Jolin Tsai", "pop", "dance"]
    }),
    imageMedia({
      id: "mayday",
      title: "Mayday",
      shortTitle: "五月天",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/-%E4%BA%94%E6%9C%88%E5%A4%A9_%E4%BA%BA%E7%94%9F%E6%97%A0%E9%99%90%E5%85%AC%E5%8F%B8-%E9%95%BF%E6%B2%99_%284%29.jpg/960px--%E4%BA%94%E6%9C%88%E5%A4%A9_%E4%BA%BA%E7%94%9F%E6%97%A0%E9%99%90%E5%85%AC%E5%8F%B8-%E9%95%BF%E6%B2%99_%284%29.jpg",
      sourceUrl: "https://en.wikipedia.org/wiki/Mayday_(Taiwanese_band)",
      caption: "台湾乐队：适合练 band、concert、old memories。",
      tags: ["Taiwan", "Mayday", "band", "concert"]
    }),
    imageMedia({
      id: "faye-wong",
      title: "Faye Wong",
      shortTitle: "王菲",
      image: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Faye_Wong_%28cropped%29.jpg",
      sourceUrl: "https://en.wikipedia.org/wiki/Faye_Wong",
      caption: "华语经典歌手：练 voice、classic song、feeling。",
      tags: ["Cantopop", "Mandopop", "Faye Wong", "voice"]
    }),
    imageMedia({
      id: "soler",
      title: "Soler",
      shortTitle: "Soler",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/HKSolerband.jpg/960px-HKSolerband.jpg",
      sourceUrl: "https://en.wikipedia.org/wiki/Soler_(band)",
      caption: "澳门背景摇滚组合：补充港澳台音乐范围。",
      tags: ["Macau", "Soler", "rock", "band"]
    })
  ]
};

const localMediaPools = Object.fromEntries(
  Object.entries(mediaPools).map(([poolName, pool]) => [poolName, [...pool]])
);

const onlineTopicSources = {
  work: {
    titles: [
      "Vue.js",
      "Vite (software)",
      "Element UI",
      "TypeScript",
      "Git",
      "Node.js",
      "HTML5",
      "CSS",
      "JavaScript",
      "ECMAScript",
      "npm",
      "Yarn (package manager)",
      "pnpm",
      "Webpack",
      "Rollup (module bundler)",
      "Babel (transcompiler)",
      "ESLint",
      "Prettier (code formatter)",
      "Visual Studio Code",
      "GitHub",
      "GitLab",
      "Chrome DevTools",
      "Representational state transfer",
      "JSON",
      "Ajax (programming)",
      "Axios (JavaScript library)",
      "Vue Router",
      "Pinia (software)",
      "Sass (style sheet language)",
      "Tailwind CSS"
    ],
    tags: ["frontend", "framework", "development", "tooling"]
  },
  life: {
    titles: [
      "Shenzhen",
      "Shenzhen Metro",
      "Shenzhen Civic Center",
      "Ping An Finance Centre",
      "OCT-LOFT",
      "Huaqiangbei",
      "Dameisha Beach",
      "Window of the World, Shenzhen",
      "Lianhuashan Park",
      "Futian District",
      "Nanshan District, Shenzhen",
      "Luohu District",
      "Shekou",
      "Shenzhen Bay Park",
      "Overseas Chinese Town",
      "Happy Valley Shenzhen",
      "Splendid China Folk Village",
      "Shenzhen University",
      "Shenzhen Bao'an International Airport",
      "Shenzhen North railway station",
      "Shun Hing Square",
      "KK100",
      "SEG Plaza",
      "Dafen Village",
      "Dapeng Fortress",
      "Wutong Mountain",
      "Shenzhen Library",
      "Shenzhen Museum",
      "Shenzhen Stock Exchange",
      "Qianhai",
      "Shenzhen Bay",
      "Yantian District",
      "Bao'an District",
      "Longgang District"
    ],
    tags: ["Shenzhen", "city", "daily life", "commute"]
  },
  chaoshan: {
    items: [
      {
        title: "Chaoshan",
        displayTitle: "潮汕",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Chaoshan_Cuisine.jpg/960px-Chaoshan_Cuisine.jpg"
      },
      {
        title: "Teochew people",
        displayTitle: "潮汕人",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Puning-YingGe.jpg"
      },
      { title: "Teochew dialect", displayTitle: "潮汕话" },
      {
        title: "Teochew cuisine",
        displayTitle: "潮汕美食",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Teochew_Hotpot_%28prepared_in_Clovis_California%29_%E6%BD%AE%E5%B7%9E%E7%81%AB%E9%8D%8B%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%85%8B%E6%B4%9B%E7%B6%AD%E6%96%AF%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89.jpg/960px-Teochew_Hotpot_%28prepared_in_Clovis_California%29_%E6%BD%AE%E5%B7%9E%E7%81%AB%E9%8D%8B%EF%BC%88%E5%9C%A8%E5%8A%A0%E5%88%A9%E7%A6%8F%E5%B0%BC%E4%BA%9E%E5%85%8B%E6%B4%9B%E7%B6%AD%E6%96%AF%E5%B8%82%E8%A3%BD%E5%82%99%EF%BC%89.jpg"
      },
      { title: "Teochew opera", displayTitle: "潮剧" },
      { title: "Yingge dance", displayTitle: "英歌舞" },
      { title: "Gongfu tea ceremony", displayTitle: "工夫茶" },
      { title: "Dancong", displayTitle: "凤凰单丛" },
      { title: "Beef ball", displayTitle: "牛肉丸" },
      { title: "Teochew porridge", displayTitle: "潮州糜" },
      { title: "Oyster omelette", displayTitle: "蚝烙" },
      { title: "Shacha sauce", displayTitle: "沙茶酱" },
      { title: "Chaozhou", displayTitle: "潮州" },
      { title: "Shantou", displayTitle: "汕头" },
      { title: "Jieyang", displayTitle: "揭阳" },
      { title: "Huilai County", displayTitle: "惠来县" },
      { title: "Longjiang, Huilai County", displayTitle: "隆江镇" },
      { title: "Puning", displayTitle: "普宁" },
      { title: "Jiexi County", displayTitle: "揭西县" },
      { title: "Rongcheng District, Jieyang", displayTitle: "榕城区" },
      { title: "Jiedong District", displayTitle: "揭东区" },
      { title: "Guangji Bridge", displayTitle: "广济桥" },
      { title: "Kaiyuan Temple (Chaozhou)", displayTitle: "开元寺" },
      { title: "Chaozhou West Lake", displayTitle: "潮州西湖" },
      { title: "Paifang Street", displayTitle: "牌坊街" },
      { title: "Chen Cihong Former Residence", displayTitle: "陈慈黉故居" },
      { title: "Nan'ao County", displayTitle: "南澳岛" },
      { title: "Nan'ao Bridge", displayTitle: "南澳大桥" },
      { title: "Shantou Small Park", displayTitle: "汕头小公园" },
      { title: "Shantou University", displayTitle: "汕头大学" },
      { title: "Jieyang Chaoshan International Airport", displayTitle: "揭阳潮汕机场" },
      { title: "Chaoshan railway station", displayTitle: "潮汕站" },
      { title: "Chaozhou railway station", displayTitle: "潮州站" },
      { title: "Han River (Guangdong)", displayTitle: "韩江" },
      { title: "Raoping County", displayTitle: "饶平县" },
      { title: "Chaoyang District, Shantou", displayTitle: "潮阳区" },
      { title: "Chaonan District", displayTitle: "潮南区" },
      { title: "Chenghai District", displayTitle: "澄海区" }
    ],
    tags: ["Chaoshan", "Jieyang", "Longjiang", "food"]
  },
  tvb: {
    items: [
      { title: "Mashin Hero Wataru", displayTitle: "魔神英雄传", contentLabel: "卡通片", quote: "机会嚟喇", quoteEnglish: "Here comes the chance." },
      { title: "Doraemon (1979 TV series)", displayTitle: "叮当/多啦A梦", contentLabel: "卡通片", quote: "帮帮我啦", quoteEnglish: "Please help me." },
      { title: "Dragon Ball Z", displayTitle: "龙珠Z", contentLabel: "卡通片", quote: "唔好放弃", quoteEnglish: "Do not give up." },
      { title: "Sailor Moon", displayTitle: "美少女战士", contentLabel: "卡通片", quote: "守住梦想", quoteEnglish: "Protect your dream." },
      { title: "City Hunter", displayTitle: "城市猎人", contentLabel: "卡通片", quote: "我接呢单案", quoteEnglish: "I will take this case." },
      { title: "Saint Seiya", displayTitle: "圣斗士星矢", contentLabel: "卡通片", quote: "我会再站起来", quoteEnglish: "I will stand up again." },
      { title: "Madö King Granzört", displayTitle: "魔动王", contentLabel: "卡通片", quote: "召唤勇气", quoteEnglish: "Call on your courage." },
      { title: "Chibi Maruko-chan", displayTitle: "樱桃小丸子", contentLabel: "卡通片", quote: "今日都要开心", quoteEnglish: "Be happy today too." },
      { title: "Bakusō Kyōdai Let's & Go!!", displayTitle: "四驱兄弟", contentLabel: "卡通片", quote: "冲线啦", quoteEnglish: "Cross the finish line." },
      { title: "Slam Dunk (manga)", displayTitle: "灌篮高手", contentLabel: "卡通片", quote: "我唔想输", quoteEnglish: "I do not want to lose." },
      { title: "Captain Tsubasa", displayTitle: "足球小将", contentLabel: "卡通片", quote: "传个波畀我", quoteEnglish: "Pass me the ball." },
      { title: "Wedding Peach", displayTitle: "婚纱小天使", contentLabel: "卡通片", quote: "相信自己", quoteEnglish: "Believe in yourself." },
      { title: "Mobile Suit Gundam Wing", displayTitle: "新机动战记高达W", contentLabel: "卡通片", quote: "任务开始", quoteEnglish: "The mission begins." },
      { title: "Cardcaptor Sakura", displayTitle: "百变小樱Magic咭", contentLabel: "卡通片", quote: "我会做到", quoteEnglish: "I can do it." },
      { title: "Pokémon (TV series)", displayTitle: "宠物小精灵", contentLabel: "卡通片", quote: "一齐出发啦", quoteEnglish: "Let us set off together." },
      { title: "Digimon Adventure", displayTitle: "数码暴龙", contentLabel: "卡通片", quote: "勇敢啲", quoteEnglish: "Be brave." },
      { title: "Ojamajo Doremi", displayTitle: "小魔女Doremi", contentLabel: "卡通片", quote: "练多一次", quoteEnglish: "Try one more time." },
      { title: "Yu-Gi-Oh! Duel Monsters", displayTitle: "游戏王", contentLabel: "卡通片", quote: "轮到我啦", quoteEnglish: "It is my turn." },
      { title: "Case Closed", displayTitle: "名侦探柯南", contentLabel: "卡通片", quote: "真相只有一个", quoteEnglish: "There is only one truth." },
      { title: "Future GPX Cyber Formula", displayTitle: "高智能方程式", contentLabel: "卡通片", quote: "加速啦", quoteEnglish: "Speed up." },
      { title: "Hime-chan's Ribbon", displayTitle: "百变小姬子", contentLabel: "卡通片", quote: "变身啦", quoteEnglish: "Transform now." },
      { title: "Magical Circle Guru Guru", displayTitle: "咕噜咕噜魔法阵", contentLabel: "卡通片", quote: "魔法开始", quoteEnglish: "The magic begins." },
      { title: "Nintama Rantarō", displayTitle: "忍者乱太郎", contentLabel: "卡通片", quote: "小心啲", quoteEnglish: "Be careful." },
      { title: "Crayon Shin-chan", displayTitle: "蜡笔小新", contentLabel: "卡通片", quote: "真系冇办法", quoteEnglish: "There is really no way." },
      { title: "Dr. Slump", displayTitle: "IQ博士", contentLabel: "卡通片", quote: "今日玩乜好", quoteEnglish: "What should we play today?" },
      { title: "Mobile Fighter G Gundam", displayTitle: "机动武斗传G高达", contentLabel: "卡通片", quote: "继续战斗", quoteEnglish: "Keep fighting." },
      { title: "Grander Musashi", displayTitle: "天才小鱼郎", contentLabel: "卡通片", quote: "今日去钓鱼", quoteEnglish: "Let us go fishing today." },
      { title: "Bomberman B-Daman Bakugaiden", displayTitle: "劲爆Bom Bom弹珠人", contentLabel: "卡通片", quote: "瞄准目标", quoteEnglish: "Aim at the target." },
      { title: "Akazukin Chacha", displayTitle: "小红帽恰恰", contentLabel: "卡通片", quote: "一齐笑啦", quoteEnglish: "Let us laugh together." },
      { title: "Moomin (1990 TV series)", displayTitle: "小肥肥一族", contentLabel: "卡通片", quote: "慢慢嚟", quoteEnglish: "Take your time." },
      { title: "Rurouni Kenshin", displayTitle: "浪客剑心", contentLabel: "卡通片", quote: "守护重要的人", quoteEnglish: "Protect the people who matter." },
      { title: "Cyber City Oedo 808", displayTitle: "电脑都市Oedo 808", contentLabel: "卡通片", quote: "查清楚先", quoteEnglish: "Find out the truth first." },
      { title: "The Greed of Man", displayTitle: "大时代", contentLabel: "粤语剧", quote: "做人最紧要开心", quoteEnglish: "Being happy matters most." },
      { title: "The File of Justice", displayTitle: "壹号皇庭", contentLabel: "粤语剧", quote: "凡事讲证据", quoteEnglish: "Everything needs evidence." },
      { title: "Healing Hands (TV series)", displayTitle: "妙手仁心", contentLabel: "粤语剧", quote: "唔好放弃", quoteEnglish: "Do not give up." },
      { title: "Detective Investigation Files", displayTitle: "刑事侦缉档案", contentLabel: "粤语剧", quote: "呢件事有古怪", quoteEnglish: "Something is strange here." },
      { title: "Journey to the West (1996 TV series)", displayTitle: "西游记", contentLabel: "粤语剧", quote: "唔使惊", quoteEnglish: "Do not be afraid." },
      { title: "Virtues of Harmony", displayTitle: "皆大欢喜", contentLabel: "粤语剧", quote: "最紧要开心", quoteEnglish: "Happiness matters most." }
    ],
    tags: ["TVB", "1990s", "cartoon", "Cantonese"]
  },
  arcade: {
    titles: [
      "The King of Fighters",
      "Street Fighter II",
      "Tekken",
      "Contra (video game)",
      "Mortal Kombat",
      "Metal Slug",
      "Mega Man",
      "Virtua Fighter",
      "Time Crisis",
      "Double Dragon (video game)",
      "Final Fight",
      "Golden Axe (video game)",
      "Puzzle Bobble",
      "Bubble Bobble",
      "Snow Bros.",
      "Captain Commando",
      "Cadillacs and Dinosaurs (arcade game)",
      "The Punisher (1993 video game)",
      "Knights of the Round (video game)",
      "The Simpsons (video game)",
      "Teenage Mutant Ninja Turtles: Turtles in Time",
      "Samurai Shodown",
      "Fatal Fury",
      "Art of Fighting",
      "Marvel vs. Capcom: Clash of Super Heroes",
      "X-Men vs. Street Fighter",
      "Daytona USA",
      "Virtua Cop",
      "The House of the Dead (video game)",
      "Raiden (video game)"
    ],
    tags: ["arcade", "1990s", "classic game", "gameplay"]
  },
  console: {
    titles: [
      "Game Boy",
      "Tetris (Game Boy video game)",
      "Pokemon Red and Blue",
      "Super Mario Land 2: 6 Golden Coins",
      "Final Fantasy VII",
      "Gran Turismo (series)",
      "God of War II",
      "God of War III",
      "Tekken 3",
      "Resident Evil (1996 video game)",
      "Metal Gear Solid (1998 video game)",
      "Crash Bandicoot (video game)",
      "Tomb Raider (1996 video game)",
      "Ridge Racer (1993 video game)",
      "Tony Hawk's Pro Skater",
      "Silent Hill (video game)",
      "Castlevania: Symphony of the Night",
      "Final Fantasy X",
      "Devil May Cry (video game)",
      "Onimusha: Warlords",
      "Kingdom Hearts (video game)",
      "Ico",
      "Shadow of the Colossus",
      "God of War (2005 video game)",
      "Uncharted: Drake's Fortune",
      "The Last of Us",
      "PlayStation 2",
      "PlayStation 3",
      "PlayStation Portable",
      "Pro Evolution Soccer"
    ],
    tags: ["console", "PlayStation", "Game Boy", "classic game"]
  },
  kids: {
    titles: [
      "Peppa Pig",
      "Maisy Mouse",
      "Mickey Mouse Clubhouse",
      "The Octonauts",
      "Alphabet song",
      "Twinkle, Twinkle, Little Star",
      "I Can Sing a Rainbow",
      "Zebra",
      "Disney Junior",
      "Cocomelon",
      "Baby Shark",
      "Super Simple Songs",
      "Sesame Street",
      "Blue's Clues",
      "Dora the Explorer",
      "PAW Patrol",
      "Thomas & Friends",
      "Pocoyo",
      "Numberblocks",
      "Alphablocks",
      "Bluey (2018 TV series)",
      "Teletubbies",
      "Masha and the Bear",
      "Tayo the Little Bus",
      "Bob the Builder",
      "Curious George (TV series)",
      "Clifford the Big Red Dog",
      "Little Baby Bum",
      "Pinkfong",
      "WordWorld"
    ],
    tags: ["kids English", "cartoon", "nursery rhyme", "listening"]
  },
  culture: {
    items: [
      { title: "The Moon Represents My Heart", displayTitle: "月亮代表我的心", artist: "邓丽君" },
      {
        title: "Teresa Teng",
        displayTitle: "邓丽君",
        artist: "台湾歌手",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/c/c0/%E5%8F%B0%E4%B8%AD%E7%B8%A3%E5%A5%BD%E4%BA%BA%E5%A5%BD%E4%BA%8B%E4%BB%A3%E8%A1%A8%E8%81%AF%E8%AA%BC%E6%9C%83_%E9%84%A7%E9%BA%97%E5%90%9B.jpg"
      },
      { title: "Shanghai Beach (song)", displayTitle: "上海滩", artist: "叶丽仪" },
      { title: "A Chinese Ghost Story (song)", displayTitle: "倩女幽魂", artist: "张国荣" },
      {
        title: "Leslie Cheung",
        displayTitle: "张国荣",
        artist: "香港歌手",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Leslie_Cheung_in_Madame_Tussauds_Hong_Kong_%28cropped%29.jpg/960px-Leslie_Cheung_in_Madame_Tussauds_Hong_Kong_%28cropped%29.jpg"
      },
      { title: "Monica (Leslie Cheung song)", displayTitle: "Monica", artist: "张国荣" },
      { title: "The Wind Continues to Blow", displayTitle: "风继续吹", artist: "张国荣" },
      { title: "Chase (Leslie Cheung song)", displayTitle: "追", artist: "张国荣" },
      { title: "Rouge (song)", displayTitle: "胭脂扣", artist: "梅艳芳" },
      {
        title: "Anita Mui",
        displayTitle: "梅艳芳",
        artist: "香港歌手",
        thumbnail: "https://upload.wikimedia.org/wikipedia/en/f/f2/Anita_Mui_singer.jpg"
      },
      { title: "Intimate Lover", displayTitle: "亲密爱人", artist: "梅艳芳" },
      { title: "Kiss Goodbye", displayTitle: "吻别", artist: "张学友" },
      {
        title: "Jacky Cheung",
        displayTitle: "张学友",
        artist: "香港歌手",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/a/ab/JackyCheung2012.jpg"
      },
      { title: "Love You More Each Day", displayTitle: "每天爱你多一些", artist: "张学友" },
      { title: "Boundless Oceans, Vast Skies", displayTitle: "海阔天空", artist: "Beyond" },
      {
        title: "Beyond (band)",
        displayTitle: "Beyond",
        artist: "香港乐队",
        thumbnail: "https://upload.wikimedia.org/wikipedia/en/b/b0/Beyond_%28band%29_in_1993.jpg"
      },
      { title: "Glorious Years", displayTitle: "光辉岁月", artist: "Beyond" },
      { title: "Really Love You", displayTitle: "真的爱你", artist: "Beyond" },
      {
        title: "Eason Chan",
        displayTitle: "陈奕迅",
        artist: "香港歌手",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/%E4%B8%8A%E6%B5%B7_%E5%92%AA%E5%92%95%E9%A2%81%E5%A5%96%E7%A4%BC%E7%BA%A2%E6%AF%AF_%281%29.jpg/960px-%E4%B8%8A%E6%B5%B7_%E5%92%AA%E5%92%95%E9%A2%81%E5%A5%96%E7%A4%BC%E7%BA%A2%E6%AF%AF_%281%29.jpg"
      },
      { title: "King of Karaoke", displayTitle: "K歌之王", artist: "陈奕迅" },
      { title: "Next Year Today", displayTitle: "明年今日", artist: "陈奕迅" },
      { title: "Under Mount Fuji", displayTitle: "富士山下", artist: "陈奕迅" },
      { title: "Red Sun (song)", displayTitle: "红日", artist: "李克勤" },
      {
        title: "Hacken Lee",
        displayTitle: "李克勤",
        artist: "香港歌手",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Hacken_lee_01.JPG"
      },
      { title: "Half Moon Serenade", displayTitle: "月半小夜曲", artist: "李克勤" },
      { title: "Qian Qian Que Ge", displayTitle: "千千阙歌", artist: "陈慧娴" },
      { title: "Sky (Faye Wong song)", displayTitle: "天空", artist: "王菲" },
      {
        title: "Faye Wong",
        displayTitle: "王菲",
        artist: "华语歌手",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Faye_Wong_%28cropped%29.jpg"
      },
      { title: "Blue and White Porcelain", displayTitle: "青花瓷", artist: "周杰伦" },
      {
        title: "Jay Chou",
        displayTitle: "周杰伦",
        artist: "台湾歌手",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Jay_Chou_in_Shanghai_2023_%284%29.jpg/960px-Jay_Chou_in_Shanghai_2023_%284%29.jpg"
      },
      {
        title: "Jolin Tsai",
        displayTitle: "蔡依林",
        artist: "台湾歌手",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/e/eb/%E8%94%A1%E4%BE%9D%E6%9E%97%E5%87%BA%E5%B8%AD%E7%8E%8B%E5%9B%BD%E5%A4%A7%E5%B8%9D%E5%85%A8%E7%90%83%E5%B7%A1%E5%9B%9E%E8%B5%9B%E7%8E%B0%E5%9C%BA_cropped_%28cropped%29.jpg"
      },
      { title: "Little Lucky", displayTitle: "小幸运", artist: "田馥甄" },
      {
        title: "Mayday (Taiwanese band)",
        displayTitle: "五月天",
        artist: "台湾乐队",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/-%E4%BA%94%E6%9C%88%E5%A4%A9_%E4%BA%BA%E7%94%9F%E6%97%A0%E9%99%90%E5%85%AC%E5%8F%B8-%E9%95%BF%E6%B2%99_%284%29.jpg/960px--%E4%BA%94%E6%9C%88%E5%A4%A9_%E4%BA%BA%E7%94%9F%E6%97%A0%E9%99%90%E5%85%AC%E5%8F%B8-%E9%95%BF%E6%B2%99_%284%29.jpg"
      },
      {
        title: "Soler (band)",
        displayTitle: "Soler",
        artist: "澳门摇滚组合",
        thumbnail: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/HKSolerband.jpg/960px-HKSolerband.jpg"
      },
      { title: "A-Mei", displayTitle: "张惠妹", artist: "台湾歌手" },
      { title: "Andy Lau", displayTitle: "刘德华", artist: "香港歌手" },
      { title: "Alan Tam", displayTitle: "谭咏麟", artist: "香港歌手" },
      { title: "Danny Chan", displayTitle: "陈百强", artist: "香港歌手" },
      { title: "Priscilla Chan", displayTitle: "陈慧娴", artist: "香港歌手" },
      { title: "Sam Hui", displayTitle: "许冠杰", artist: "香港歌手" },
      { title: "George Lam", displayTitle: "林子祥", artist: "香港歌手" },
      { title: "Paula Tsui", displayTitle: "徐小凤", artist: "香港歌手" },
      { title: "Roman Tam", displayTitle: "罗文", artist: "香港歌手" },
      { title: "Sammi Cheng", displayTitle: "郑秀文", artist: "香港歌手" },
      { title: "Kelly Chen", displayTitle: "陈慧琳", artist: "香港歌手" },
      { title: "Joey Yung", displayTitle: "容祖儿", artist: "香港歌手" },
      { title: "Miriam Yeung", displayTitle: "杨千嬅", artist: "香港歌手" },
      { title: "S.H.E", displayTitle: "S.H.E", artist: "台湾组合" },
      { title: "Simple Love", displayTitle: "简单爱", artist: "周杰伦" },
      { title: "Rice Field (song)", displayTitle: "稻香", artist: "周杰伦" },
      { title: "Suddenly Missing You", displayTitle: "突然好想你", artist: "五月天" },
      { title: "Starry Starry Night (Mayday song)", displayTitle: "星空", artist: "五月天" },
      { title: "Those Bygone Years", displayTitle: "那些年", artist: "胡夏" },
      { title: "Unfortunately Not You", displayTitle: "可惜不是你", artist: "梁静茹" },
      { title: "No Ifs", displayTitle: "没有如果", artist: "梁静茹" },
      { title: "At Least I Still Have You", displayTitle: "至少还有你", artist: "林忆莲" },
      { title: "Love Yourself (Karen Mok song)", displayTitle: "爱自己", artist: "莫文蔚" },
      { title: "Love Like a Tidal Wave", displayTitle: "爱如潮水", artist: "张信哲" },
      { title: "Friends (Wakin Chau song)", displayTitle: "朋友", artist: "周华健" },
      { title: "Wakin Chau", displayTitle: "周华健", artist: "台湾歌手" },
      { title: "Richie Jen", displayTitle: "任贤齐", artist: "台湾歌手" },
      { title: "Wang Leehom", displayTitle: "王力宏", artist: "台湾歌手" },
      { title: "David Tao", displayTitle: "陶喆", artist: "台湾歌手" },
      { title: "A-Lin", displayTitle: "A-Lin", artist: "台湾歌手" },
      { title: "Tomorrow Will Be Better", displayTitle: "明天会更好", artist: "群星" },
      { title: "Billie Jean", artist: "Michael Jackson" },
      { title: "Beat It", artist: "Michael Jackson" },
      { title: "Thriller (song)", displayTitle: "Thriller", artist: "Michael Jackson" },
      { title: "Man in the Mirror", artist: "Michael Jackson" }
    ],
    tags: ["Cantopop", "Mandopop", "Hong Kong", "Taiwan"]
  }
};

const onlineTopicState = {};
const minOnlineItemsPerTopic = 30;

const topics = {
  work: {
    label: "Vue 工作",
    keywords: "component, bug, layout",
    mediaPool: "workScenes",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Vue.js_Logo_2.svg",
    imageFit: "contain",
    caption: "前端开发场景：组件、布局、接口、权限和重构。",
    visualTags: ["Vue 3", "Element Plus", "Vite", "Pure Admin"],
    materials: [
      "核心句型：I fixed... / I am working on... / The page loads...",
      "工作英语先练可复用短句，不急着说复杂长句。",
      "重点区分 bug、issue、response、layout 这些程序员高频词。"
    ],
    picture: [
      {
        question: "看到这张 {{media.shortTitle}} 的前端资料图，可以说：",
        answer: "I use {{media.shortTitle}} in front-end development.",
        options: [
          {
            text: "I use {{media.shortTitle}} in front-end development.",
            explain: "use + 工具/技术 + in front-end development，表示在前端开发中使用它。"
          },
          {
            text: "I cook {{media.shortTitle}} for dinner.",
            explain: "cook ... for dinner 是做饭语境，不适合前端技术图片。"
          },
          {
            text: "I sing {{media.shortTitle}} at a concert.",
            explain: "sing at a concert 是音乐场景，不是前端开发。"
          }
        ],
        cn: "我在前端开发中使用 {{media.shortTitle}}。",
        tip: "技术工具不一定要翻译，先保留名称，再补充用途。"
      },
      {
        question: "介绍 {{media.shortTitle}} 和工作流的关系，哪句自然？",
        answer: "{{media.shortTitle}} is part of my front-end workflow.",
        options: [
          {
            text: "{{media.shortTitle}} is part of my front-end workflow.",
            explain: "part of my front-end workflow 表示它是前端工作流的一部分。"
          },
          {
            text: "{{media.shortTitle}} is part of my breakfast.",
            explain: "breakfast 是早餐，不能用来介绍前端技术。"
          },
          {
            text: "{{media.shortTitle}} is part of my TVB memory.",
            explain: "TVB memory 是童年港剧记忆，不是工作流。"
          }
        ],
        cn: "{{media.shortTitle}} 是我前端工作流的一部分。",
        tip: "workflow 是工作流，比 work 更具体。"
      },
      {
        question: "想继续学习 {{media.shortTitle}}，选哪句？",
        answer: "I want to learn more about {{media.shortTitle}}.",
        options: [
          {
            text: "The singer starts the concert.",
            explain: "singer/concert 是演唱会场景，不是学习前端技术。"
          },
          {
            text: "I want to learn more about {{media.shortTitle}}.",
            explain: "learn more about + 技术名，表示想进一步学习。"
          },
          {
            text: "The train leaves at midnight.",
            explain: "train leaves 是火车离开，变成交通场景。"
          }
        ],
        cn: "我想继续学习 {{media.shortTitle}}。",
        tip: "learn more about... 是适合技术学习的通用句型。"
      }
    ],
    blank: [
      {
        sentence: ["I", "use", "____", "in", "front-end", "development."],
        answer: "{{media.shortTitle}}",
        bank: [
          { word: "{{media.shortTitle}}", explain: "这里要填当前图片对应的前端技术或工具。" },
          { word: "song", explain: "song 是歌曲，不是前端开发工具。" },
          { word: "metro", explain: "metro 是地铁，不是这张工作图片的素材。" },
          { word: "camera", explain: "camera 是相机，和前端开发语境无关。" }
        ],
        cn: "我在前端开发中使用 {{media.shortTitle}}。",
        tip: "use A in B 表示在某个场景使用某个工具。"
      },
      {
        sentence: ["____", "is", "part", "of", "my", "front-end", "workflow."],
        answer: "{{media.shortTitle}}",
        bank: [
          { word: "{{media.shortTitle}}", explain: "当前素材名放在句首，表示它是前端工作流的一部分。" },
          { word: "hungry", explain: "hungry 是饿了，只能形容人或动物。" },
          { word: "cloudy", explain: "cloudy 是多云，用来描述天气。" },
          { word: "concert", explain: "concert 是演唱会，不是前端工作流。" }
        ],
        cn: "{{media.shortTitle}} 是我前端工作流的一部分。",
        tip: "part of my workflow 是工作表达里很自然的说法。"
      },
      {
        sentence: ["I", "want", "to", "learn", "more", "about", "____."],
        answer: "{{media.shortTitle}}",
        bank: [
          { word: "{{media.shortTitle}}", explain: "learn more about 后面接当前技术名，表示继续学习它。" },
          { word: "umbrella", explain: "umbrella 是雨伞，和 API 无关。" },
          { word: "market", explain: "market 是市场，不是当前前端素材。" },
          { word: "voice", explain: "voice 是声音，不是这里要学习的技术。" }
        ],
        cn: "我想继续学习 {{media.shortTitle}}。",
        tip: "learn more about... 比 learn... 更像“进一步了解”。"
      }
    ],
    sentence: [
      {
        cn: "我在工作中使用 {{media.shortTitle}}。",
        words: ["I", "use", "{{media.shortTitle}}", "in", "my", "work"],
        answer: "I use {{media.shortTitle}} in my work.",
        pattern: "I use + 技术/工具 + in my work。",
        tip: "in my work 比 at my work 更自然。"
      },
      {
        cn: "我想继续学习 {{media.shortTitle}}。",
        words: ["I", "want", "to", "learn", "more", "about", "{{media.shortTitle}}"],
        answer: "I want to learn more about {{media.shortTitle}}.",
        pattern: "I want to learn more about + 技术/工具。",
        tip: "about 后面直接接主题名。"
      },
      {
        cn: "{{media.shortTitle}} 对前端开发很有用。",
        words: ["{{media.shortTitle}}", "is", "useful", "for", "front-end", "development"],
        answer: "{{media.shortTitle}} is useful for front-end development.",
        pattern: "A is useful for B，表示 A 对 B 有用。",
        tip: "useful for + 名词/动名词，是技术介绍常用句型。"
      }
    ]
  },
  life: {
    label: "深圳生活",
    keywords: "metro, coffee, weather",
    mediaPool: "shenzhenLife",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Skyline_of_Shenzhen.jpg",
    caption: "把每天通勤、咖啡、天气和城市生活换成可开口的英文。",
    visualTags: ["Shenzhen", "metro", "coffee", "rush hour"],
    materials: [
      "生活英语先练“我每天会说的话”，比如通勤、天气、点咖啡。",
      "深圳场景可以高频练 in Shenzhen、take the metro、after work。",
      "每天用 3 句英文复盘：今天去哪、做了什么、感觉如何。"
    ],
    picture: [
      {
        question: "看到这张 {{media.shortTitle}} 的资料图，可以说：",
        answer: "I can talk about {{media.shortTitle}} in English.",
        options: [
          {
            text: "I can talk about {{media.shortTitle}} in English.",
            explain: "talk about + 地点/主题，表示可以用英语介绍这个素材。"
          },
          {
            text: "I fixed {{media.shortTitle}} in my code.",
            explain: "fixed ... in my code 是修代码问题，不适合城市地点图片。"
          },
          {
            text: "I cooked {{media.shortTitle}} for dinner.",
            explain: "cooked ... for dinner 是做饭语境，不能用来描述地点。"
          }
        ],
        cn: "我可以用英语聊 {{media.shortTitle}}。",
        tip: "看到具体地点图，先用 I can talk about... 建立开口句。"
      },
      {
        question: "介绍深圳生活里的 {{media.shortTitle}}，哪句自然？",
        answer: "{{media.shortTitle}} is part of my Shenzhen life.",
        options: [
          {
            text: "{{media.shortTitle}} is part of my Shenzhen life.",
            explain: "part of my Shenzhen life 表示它是深圳生活的一部分。"
          },
          {
            text: "{{media.shortTitle}} is a JavaScript error.",
            explain: "JavaScript error 是前端报错，不是深圳地点介绍。"
          },
          {
            text: "{{media.shortTitle}} is a pop song.",
            explain: "pop song 是音乐语境，不适合城市地点。"
          }
        ],
        cn: "{{media.shortTitle}} 是我深圳生活的一部分。",
        tip: "介绍熟悉地点时，可以用 is part of my life。"
      },
      {
        question: "如果周末想去 {{media.shortTitle}} 看看，可以说：",
        answer: "I want to visit {{media.shortTitle}} this weekend.",
        options: [
          {
            text: "I want to visit {{media.shortTitle}} this weekend.",
            explain: "visit + 地点，this weekend 表示这个周末。"
          },
          {
            text: "I want to merge {{media.shortTitle}} this weekend.",
            explain: "merge 是合并代码分支，不能搭配地点。"
          },
          {
            text: "I want to delete {{media.shortTitle}} this weekend.",
            explain: "delete 是删除，语义不适合周末去某个地点。"
          }
        ],
        cn: "这个周末我想去 {{media.shortTitle}} 看看。",
        tip: "想去某地用 I want to visit + 地点。"
      }
    ],
    blank: [
      {
        sentence: ["I", "can", "talk", "about", "____", "in", "English."],
        answer: "{{media.shortTitle}}",
        bank: [
          { word: "{{media.shortTitle}}", explain: "这里要填当前图片对应的地点或主题。" },
          { word: "button", explain: "button 是按钮，不是地点。" },
          { word: "concert", explain: "concert 是演唱会，不是你生活的城市。" },
          { word: "branch", explain: "branch 是分支或树枝，不是城市。" }
        ],
        cn: "我可以用英语聊 {{media.shortTitle}}。",
        tip: "talk about 后面可以直接接一个地点或主题。"
      },
      {
        sentence: ["____", "is", "part", "of", "my", "Shenzhen", "life."],
        answer: "{{media.shortTitle}}",
        bank: [
          { word: "{{media.shortTitle}}", explain: "当前素材名放在句首，表示它是深圳生活的一部分。" },
          { word: "syntax", explain: "syntax 是代码语法，不是深圳生活地点。" },
          { word: "ticket", explain: "ticket 是票，不是这张图片的素材名。" },
          { word: "raincoat", explain: "raincoat 是雨衣，不是当前地点。" }
        ],
        cn: "{{media.shortTitle}} 是我深圳生活的一部分。",
        tip: "part of my life 是很实用的生活表达。"
      },
      {
        sentence: ["I", "want", "to", "visit", "____", "this", "weekend."],
        answer: "{{media.shortTitle}}",
        bank: [
          { word: "{{media.shortTitle}}", explain: "visit 后面接当前图片对应的地点。" },
          { word: "folder", explain: "folder 是文件夹，不是可以 visit 的深圳地点。" },
          { word: "drama", explain: "drama 是电视剧/戏剧，不是当前图片地点。" },
          { word: "style", explain: "style 是样式，不是地点名。" }
        ],
        cn: "这个周末我想去 {{media.shortTitle}}。",
        tip: "visit + 地点，比 go to 更适合做完整练习句。"
      }
    ],
    sentence: [
      {
        cn: "我可以用英语介绍 {{media.shortTitle}}。",
        words: ["I", "can", "describe", "{{media.shortTitle}}", "in", "English"],
        answer: "I can describe {{media.shortTitle}} in English.",
        pattern: "I can describe + 地点/主题 + in English。",
        tip: "describe 比 say 更适合“介绍/描述”。"
      },
      {
        cn: "这张图片让我想到深圳生活。",
        words: ["This", "picture", "reminds", "me", "of", "life", "in", "Shenzhen"],
        answer: "This picture reminds me of life in Shenzhen.",
        pattern: "This picture reminds me of... 表示这张图让我想到……",
        tip: "remind me of 是很常用的“让我想起”。"
      },
      {
        cn: "这个周末我想去 {{media.shortTitle}}。",
        words: ["I", "want", "to", "visit", "{{media.shortTitle}}", "this", "weekend"],
        answer: "I want to visit {{media.shortTitle}} this weekend.",
        pattern: "I want to visit + 地点 + this weekend。",
        tip: "visit 后面直接接地点，不需要加 to。"
      }
    ]
  },
  chaoshan: {
    label: "潮汕家乡",
    keywords: "Jieyang, Longjiang, food",
    mediaPool: "chaoshanHome",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/%E6%A6%95%E6%B1%9F%E9%9F%B3%E4%B9%90%E5%96%B7%E6%B3%89.jpg/960px-%E6%A6%95%E6%B1%9F%E9%9F%B3%E4%B9%90%E5%96%B7%E6%B3%89.jpg",
    caption: "把潮汕、揭阳、隆江、美食、景点和家乡记忆变成可以开口的英文。",
    visualTags: ["Chaoshan", "Jieyang", "Longjiang", "food"],
    materials: [
      "介绍家乡先练三件事：where I am from、what it is famous for、what I miss most。",
      "潮汕题重点练 food、hometown、culture、tourist spot、local life。",
      "遇到专有名词不用硬翻，先保留名字，再用 simple English 解释。"
    ],
    picture: [
      {
        question: "看到这张 {{media.shortTitle}} 的家乡资料图，可以说：",
        answer: "I can introduce {{media.shortTitle}} in English.",
        options: [
          {
            text: "I can introduce {{media.shortTitle}} in English.",
            explain: "introduce + 地点/食物/文化，表示用英语介绍这个家乡素材。"
          },
          {
            text: "I can debug {{media.shortTitle}} in the console.",
            explain: "debug 和 console 是前端排查语境，不适合家乡文旅素材。"
          },
          {
            text: "I can delete {{media.shortTitle}} from the branch.",
            explain: "delete 和 branch 是代码语境，和图片内容不匹配。"
          }
        ],
        cn: "我可以用英语介绍 {{media.shortTitle}}。",
        tip: "介绍家乡素材时，introduce 比 say 更自然。"
      },
      {
        question: "{{media.shortTitle}} 和潮汕记忆有关，哪句最自然？",
        answer: "{{media.shortTitle}} reminds me of my hometown.",
        options: [
          {
            text: "{{media.shortTitle}} reminds me of my hometown.",
            explain: "remind me of my hometown 表示让我想起家乡。"
          },
          {
            text: "{{media.shortTitle}} reminds me of a layout bug.",
            explain: "layout bug 是页面布局错误，不是家乡记忆。"
          },
          {
            text: "{{media.shortTitle}} reminds me of a loading spinner.",
            explain: "loading spinner 是前端加载图标，语境不对。"
          }
        ],
        cn: "{{media.shortTitle}} 让我想起家乡。",
        tip: "remind me of... 是表达回忆感最实用的句型。"
      },
      {
        question: "想跟朋友聊 {{media.shortTitle}}，可以说：",
        answer: "I want to tell my friend about {{media.shortTitle}}.",
        options: [
          {
            text: "I want to tell my friend about {{media.shortTitle}}.",
            explain: "tell someone about... 表示跟某人介绍/聊某个主题。"
          },
          {
            text: "I want to compile {{media.shortTitle}} before lunch.",
            explain: "compile 是编译代码，不适合潮汕美食或景点。"
          },
          {
            text: "I want to resize {{media.shortTitle}} in CSS.",
            explain: "resize in CSS 是调整页面尺寸，不是介绍家乡。"
          }
        ],
        cn: "我想跟朋友聊 {{media.shortTitle}}。",
        tip: "tell my friend about + 主题，比 tell my friend + 主题 更完整。"
      }
    ],
    blank: [
      {
        sentence: ["I", "can", "introduce", "____", "in", "simple", "English."],
        answer: "{{media.shortTitle}}",
        bank: [
          { word: "{{media.shortTitle}}", explain: "这里要填当前图片对应的潮汕素材。" },
          { word: "permission", explain: "permission 是权限，不是家乡素材。" },
          { word: "layout", explain: "layout 是页面布局，不是当前图片内容。" },
          { word: "console", explain: "console 是控制台，和潮汕文旅美食无关。" }
        ],
        cn: "我可以用简单英语介绍 {{media.shortTitle}}。",
        tip: "simple English 很重要，先讲清楚，不追求复杂。"
      },
      {
        sentence: ["____", "reminds", "me", "of", "my", "hometown."],
        answer: "{{media.shortTitle}}",
        bank: [
          { word: "{{media.shortTitle}}", explain: "当前素材名放句首，表示它让我想起家乡。" },
          { word: "branch", explain: "branch 是分支，不能自然表达家乡回忆。" },
          { word: "syntax", explain: "syntax 是语法/代码语法，不是潮汕记忆。" },
          { word: "button", explain: "button 是按钮，不是当前素材。" }
        ],
        cn: "{{media.shortTitle}} 让我想起家乡。",
        tip: "reminds 是第三人称单数，主语是一个素材名时用 reminds。"
      },
      {
        sentence: ["My", "hometown", "is", "Longjiang", "in", "Jieyang,", "____."],
        answer: "Guangdong",
        bank: [
          { word: "Guangdong", explain: "揭阳在广东，英文地址从小到大可说 Longjiang in Jieyang, Guangdong。" },
          { word: "component", explain: "component 是组件，不是省份。" },
          { word: "rhythm", explain: "rhythm 是节奏，不能放在地址里。" },
          { word: "episode", explain: "episode 是电视剧的一集，不是地点。" }
        ],
        cn: "我的老家是广东揭阳隆江。",
        tip: "介绍老家可以说 My hometown is Longjiang in Jieyang, Guangdong."
      }
    ],
    sentence: [
      {
        cn: "我的老家是广东揭阳隆江。",
        words: ["My", "hometown", "is", "Longjiang", "in", "Jieyang,", "Guangdong"],
        answer: "My hometown is Longjiang in Jieyang, Guangdong.",
        pattern: "My hometown is + 镇/城市 + in + 地级市, 省份。",
        tip: "Longjiang、Jieyang、Guangdong 这些专有名词保留拼音即可。"
      },
      {
        cn: "我可以用英语介绍 {{media.shortTitle}}。",
        words: ["I", "can", "introduce", "{{media.shortTitle}}", "in", "English"],
        answer: "I can introduce {{media.shortTitle}} in English.",
        pattern: "I can introduce + 主题 + in English。",
        tip: "介绍景点、美食、文化，都可以先用 introduce。"
      },
      {
        cn: "{{media.shortTitle}} 让我想起潮汕文化。",
        words: ["{{media.shortTitle}}", "reminds", "me", "of", "Chaoshan", "culture"],
        answer: "{{media.shortTitle}} reminds me of Chaoshan culture.",
        pattern: "A reminds me of B，表示 A 让我想起 B。",
        tip: "Chaoshan culture 可以泛指潮汕文化。"
      }
    ]
  },
  tvb: {
    label: "TVB 童年",
    keywords: "cartoons, dramas, Cantonese",
    mediaPool: "tvbNostalgia",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/TVB_Peacock_logo.svg",
    imageFit: "contain",
    caption: "把 80 后港剧情怀、粤语电视剧和童年卡通变成英文表达。",
    visualTags: ["TVB", "cartoons", "Cantonese dramas", "episode"],
    materials: [
      "核心词：cartoon 卡通片，drama 电视剧，episode 一集，character 角色。",
      "童年经历常用 used to... 或 grew up watching...",
      "卡通片常用 Cantonese dubbing 粤语配音、theme song 主题曲、after-school show 放学后看的节目。",
      "台词题只用很短的粤语句子做听感练习，重点是把意思转成自然英文。"
    ],
    picture: [
      {
        question: "{{media.shortTitle}} 这部{{media.contentLabel}}里的短句「{{media.quote}}」最接近哪句英文？",
        answer: "{{media.quoteEnglish}}",
        options: [
          {
            text: "{{media.quoteEnglish}}",
            explain: "这是这句粤语短句的自然英文意思，先抓意思，不逐字硬翻。"
          },
          {
            text: "I fixed a layout bug.",
            explain: "这是前端工作句，不是这句台词的意思。"
          },
          {
            text: "I take the metro to work.",
            explain: "这是通勤句，和这句台词语义不对应。"
          }
        ],
        cn: "把这句粤语台词转成自然英文。",
        tip: "短台词先翻意思，不要逐字把每个粤语词硬搬成英文。"
      },
      {
        question: "小时候放学后看 {{media.shortTitle}}，哪句最自然？",
        answer: "I grew up watching {{media.shortTitle}} after school.",
        options: [
          {
            text: "I grew up watching {{media.shortTitle}} after school.",
            explain: "grew up watching... 表示从小看着某个节目长大；after school 是放学后。"
          },
          {
            text: "I deployed {{media.shortTitle}} after school.",
            explain: "deploy 是部署代码，和童年看卡通片的语境不符。"
          },
          {
            text: "I cooked {{media.shortTitle}} after school.",
            explain: "cook 是煮食物，不能用来表达看节目。"
          }
        ],
        cn: "我小时候放学后看 {{media.shortTitle}}。",
        tip: "童年回忆很适合用 I grew up watching...，比 I watched... 更有情感。"
      },
      {
        question: "想说「{{media.quote}}」是一句 {{media.contentLabel}} 里很有记忆点的对白，哪个表达最自然？",
        answer: "It is a memorable line.",
        options: [
          {
            text: "It is a memorable line.",
            explain: "memorable line 表示令人记得住的台词/对白。"
          },
          {
            text: "It is a Git branch.",
            explain: "Git branch 是代码分支，不是影视对白。"
          },
          {
            text: "It is a weather report.",
            explain: "weather report 是天气预报，和台词无关。"
          }
        ],
        cn: "这是一句让人记得住的经典对白。",
        tip: "line 可以表示台词；memorable line 就是有记忆点的台词。"
      },
      {
        question: "听 {{media.shortTitle}} 的粤语配音对白练英语，选哪句？",
        answer: "Cantonese-dubbed lines help me learn natural tone.",
        options: [
          {
            text: "Cantonese-dubbed lines help me learn natural tone.",
            explain: "Cantonese-dubbed 表示粤语配音；lines 是台词；natural tone 是自然语气。"
          },
          {
            text: "Cantonese coffee helps me deploy faster.",
            explain: "coffee/deploy 是咖啡和部署，语义偏了。"
          },
          {
            text: "Cantonese syntax helps me cook dinner.",
            explain: "syntax/cook dinner 不适合影视台词语境。"
          }
        ],
        cn: "粤语配音对白帮助我学习自然语气。",
        tip: "dubbed 是“配音的”；Cantonese-dubbed cartoon 就是粤语配音卡通。"
      }
    ],
    blank: [
      {
        sentence: ["I", "grew", "up", "watching", "____", "after", "school."],
        answer: "{{media.shortTitle}}",
        bank: [
          { word: "{{media.shortTitle}}", explain: "这里要填当前题目的节目名，表示小时候放学后看它。" },
          { word: "layout", explain: "layout 是页面布局，不是卡通片或电视剧名。" },
          { word: "metro", explain: "metro 是地铁，不能搭配 grew up watching。" },
          { word: "coffee", explain: "coffee 是咖啡，不是可以观看的节目。" }
        ],
        cn: "我小时候放学后看 {{media.shortTitle}}。",
        tip: "grew up watching + 节目名，表达“看着它长大”。"
      },
      {
        sentence: ["A", "short", "sentence", "from", "{{media.shortTitle}}", "is", "called", "a", "____."],
        answer: "line",
        bank: [
          { word: "line", explain: "line 可以表示影视台词，一句对白就是 a line。" },
          { word: "button", explain: "button 是按钮，不是台词。" },
          { word: "metro", explain: "metro 是地铁，不是影视句子。" },
          { word: "branch", explain: "branch 是分支，偏 Git。" }
        ],
        cn: "{{media.shortTitle}} 里的一句短台词，英文可以叫 a line。",
        tip: "line 除了线，也可以表示台词。"
      },
      {
        sentence: ["One", "episode", "of", "{{media.shortTitle}}", "is", "called", "an", "____."],
        answer: "episode",
        bank: [
          { word: "episode", explain: "episode 是“一集”，适合卡通片和电视剧。" },
          { word: "ingredient", explain: "ingredient 是食材，和节目的一集无关。" },
          { word: "branch", explain: "branch 是 Git 分支，不是卡通片的一集。" },
          { word: "metro", explain: "metro 是地铁，不是节目单位。" }
        ],
        cn: "{{media.shortTitle}} 的一集，英文叫 an episode。",
        tip: "episode 前面用 an，因为 episode 以元音音素开头。"
      },
      {
        sentence: ["The", "line", "\"{{media.quote}}\"", "is", "easy", "to", "____."],
        answer: "remember",
        bank: [
          { word: "remember", explain: "easy to remember 表示容易记住，适合经典台词。" },
          { word: "deploy", explain: "deploy 是部署项目，不是记台词。" },
          { word: "drink", explain: "drink 是喝，不能和 line 搭配。" },
          { word: "align", explain: "align 是对齐，偏 CSS 布局。" }
        ],
        cn: "这句台词很容易记住。",
        tip: "easy to + 动词原形：easy to remember, easy to understand。"
      },
      {
        sentence: ["Cantonese", "dialogue", "helps", "me", "understand", "natural", "____."],
        answer: "tone",
        bank: [
          { word: "tone", explain: "tone 是语气/语调，粤语对白很适合练这个。" },
          { word: "layout", explain: "layout 是页面布局，不是说话语气。" },
          { word: "ticket", explain: "ticket 是票或工单，不是语气。" },
          { word: "coffee", explain: "coffee 是咖啡，语义不对。" }
        ],
        cn: "粤语对白帮助我理解自然语气。",
        tip: "dialogue 是对白；tone 是语气和语调。"
      }
    ],
    sentence: [
      {
        cn: "这句「{{media.quote}}」的意思是「{{media.quoteEnglish}}」。",
        words: ["The", "line", "\"{{media.quote}}\"", "means", "\"{{media.quoteEnglish}}\""],
        answer: "The line \"{{media.quote}}\" means \"{{media.quoteEnglish}}\".",
        pattern: "The line + means + 英文意思，用来解释一句台词。",
        tip: "解释短句时，用 means 很自然。"
      },
      {
        cn: "我可以用 {{media.shortTitle}} 的台词学习日常英语。",
        words: ["I", "can", "learn", "daily", "English", "from", "{{media.shortTitle}}", "lines"],
        answer: "I can learn daily English from {{media.shortTitle}} lines.",
        pattern: "learn A from B，表示从 B 学 A。",
        tip: "lines 在这里是台词，不是线条。"
      },
      {
        cn: "我小时候放学后会看 {{media.shortTitle}}。",
        words: ["I", "grew", "up", "watching", "{{media.shortTitle}}", "after", "school"],
        answer: "I grew up watching {{media.shortTitle}} after school.",
        pattern: "I grew up watching... 表示我小时候看着某节目长大。",
        tip: "after school 是放学后，适合 80 后/90 后电视卡通记忆。"
      },
      {
        cn: "粤语台词听起来很自然、很好记。",
        words: ["Cantonese", "lines", "sound", "natural", "and", "memorable"],
        answer: "Cantonese lines sound natural and memorable.",
        pattern: "主语 + sound + 形容词，表示听起来怎样。",
        tip: "memorable 表示有记忆点、容易记住。"
      }
    ]
  },
  arcade: {
    label: "街机游戏",
    keywords: "KOF, Street Fighter, Contra",
    mediaPool: "arcadeClassics",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80",
    caption: "用街机厅、格斗游戏、横版过关和手柄动作练过去经历。",
    visualTags: ["KOF", "Street Fighter", "Contra", "combo"],
    materials: [
      "核心词：arcade 游戏厅，combo 连招，round 回合，boss 关底敌人。",
      "童年游戏经历常用 used to play... at the arcade。",
      "格斗游戏里 win a round、lose a round、practice a combo 都很实用。"
    ],
    picture: [
      {
        question: "小时候去游戏厅玩 {{media.shortTitle}}，可以说：",
        answer: "I used to play {{media.shortTitle}} at the arcade.",
        options: [
          {
            text: "I used to play {{media.shortTitle}} at the arcade.",
            explain: "used to play 表示过去常玩；arcade 是游戏厅，游戏名放在 play 后面。"
          },
          {
            text: "I used to cook {{media.shortTitle}} in the kitchen.",
            explain: "cook 是做饭，游戏名称不能当食物；场景也从游戏厅变成厨房。"
          },
          {
            text: "I used to deploy {{media.shortTitle}} to production.",
            explain: "deploy to production 是发布上线，偏开发工作，不是玩街机。"
          }
        ],
        cn: "我以前常在游戏厅玩 {{media.shortTitle}}。",
        tip: "at the arcade 是“在游戏厅”，不是 in the arcade 也可以但 at 更自然。"
      },
      {
        question: "玩 {{media.shortTitle}} 这类格斗游戏，一局/一回合哪个词最合适？",
        answer: "round",
        options: [
          {
            text: "round",
            explain: "round 是回合，格斗游戏里非常常见。"
          },
          {
            text: "folder",
            explain: "folder 是文件夹，和游戏对局无关。"
          },
          {
            text: "umbrella",
            explain: "umbrella 是雨伞，语义不相关。"
          }
        ],
        cn: "{{media.shortTitle}} 这类格斗游戏里的一回合。",
        tip: "win a round 是赢一回合，lose a round 是输一回合。"
      },
      {
        question: "玩 {{media.shortTitle}} 练连招，可以怎么说？",
        answer: "I practiced combos in {{media.shortTitle}}.",
        options: [
          {
            text: "I practiced combos in {{media.shortTitle}}.",
            explain: "practiced combos 是练连招；in + 游戏名 表示在这个游戏里。"
          },
          {
            text: "I practiced coffee in {{media.shortTitle}}.",
            explain: "coffee 是咖啡，不能 practice coffee；动词和对象搭配错了。"
          },
          {
            text: "I printed combos in the metro.",
            explain: "printed 是打印；metro 是地铁，场景错了。"
          }
        ],
        cn: "我在 {{media.shortTitle}} 里练连招。",
        tip: "combo 是游戏连招；practice a combo / practice combos 都可以。"
      }
    ],
    blank: [
      {
        sentence: ["I", "played", "classic", "games", "at", "the", "____."],
        answer: "arcade",
        bank: [
          { word: "arcade", explain: "arcade 是游戏厅，最符合小时候玩街机。" },
          { word: "library", explain: "library 是图书馆，不是街机厅。" },
          { word: "component", explain: "component 是组件，偏前端开发。" },
          { word: "weather", explain: "weather 是天气，不是地点。" }
        ],
        cn: "我在游戏厅玩经典游戏。",
        tip: "play games at the arcade 是自然搭配。"
      },
      {
        sentence: ["I", "lost", "the", "first", "____", "but", "won", "the", "match."],
        answer: "round",
        bank: [
          { word: "round", explain: "round 是回合；先输第一回合但赢比赛很合理。" },
          { word: "bug", explain: "bug 是程序错误，不能 lost the first bug。" },
          { word: "song", explain: "song 是歌，和格斗比赛单位不匹配。" },
          { word: "ticket", explain: "ticket 是票或工单，不是比赛回合。" }
        ],
        cn: "我输了第一回合，但赢了整场比赛。",
        tip: "match 是整场比赛，round 是其中一回合。"
      },
      {
        sentence: ["{{media.shortTitle}}", "is", "a", "classic", "____", "game."],
        answer: "action",
        bank: [
          { word: "action", explain: "action game 是动作游戏，魂斗罗属于这个表达。" },
          { word: "coffee", explain: "coffee game 不自然，咖啡不是游戏类型。" },
          { word: "metro", explain: "metro 是地铁，不是游戏类型。" },
          { word: "syntax", explain: "syntax 是语法，偏代码。" }
        ],
        cn: "{{media.shortTitle}} 是经典动作游戏。",
        tip: "classic action game 可以描述魂斗罗、洛克人这类童年游戏。"
      }
    ],
    sentence: [
      {
        cn: "我小时候喜欢去游戏厅。",
        words: ["I", "liked", "going", "to", "the", "arcade", "when", "I", "was", "a", "kid"],
        answer: "I liked going to the arcade when I was a kid.",
        pattern: "liked going to + 地点；when I was a kid 表示小时候。",
        tip: "喜欢做某事可以说 like doing，也可以说 like to do。"
      },
      {
        cn: "我以前经常在 {{media.shortTitle}} 里练连招。",
        words: ["I", "used", "to", "practice", "combos", "in", "{{media.shortTitle}}"],
        answer: "I used to practice combos in {{media.shortTitle}}.",
        pattern: "used to practice 表示以前经常练；in + 游戏名 表示在某个游戏里。",
        tip: "combo 是游戏口语里很有画面感的词。"
      },
      {
        cn: "我喜欢经典街机游戏。",
        words: ["I", "like", "classic", "arcade", "games"],
        answer: "I like classic arcade games.",
        pattern: "classic arcade games 是名词短语，classic 放在 arcade games 前面。",
        tip: "classic 不只是经典，也有老派、耐玩的感觉。"
      }
    ]
  },
  console: {
    label: "主机游戏",
    keywords: "Game Boy, PlayStation, God of War",
    mediaPool: "consoleClassics",
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/God_of_War_Logo.png",
    imageFit: "contain",
    caption: "从 Game Boy、PS1、PS2、PS3 到 God of War，练游戏喜好表达。",
    visualTags: ["Game Boy", "PS1", "PS2", "PS3", "God of War"],
    materials: [
      "核心词：console 主机，controller 手柄，series 系列，level 关卡。",
      "喜欢某个系列可以说 I am a big fan of...",
      "说游戏体验，先练 story、combat、level、boss 这些简单词。"
    ],
    picture: [
      {
        question: "你喜欢 {{media.shortTitle}}，可以说：",
        answer: "I am a big fan of {{media.shortTitle}}.",
        options: [
          {
            text: "I am a big fan of {{media.shortTitle}}.",
            explain: "big fan of 表示非常喜欢；后面直接接游戏名或系列名。"
          },
          {
            text: "I am a big fan of the weather report.",
            explain: "weather report 是天气预报，不是游戏系列。"
          },
          {
            text: "I am a big fan of API errors.",
            explain: "API errors 是接口错误，没人会自然说自己是粉丝。"
          }
        ],
        cn: "我是 {{media.shortTitle}} 的忠实粉丝。",
        tip: "I am a big fan of... 比 I very like... 自然很多。"
      },
      {
        question: "{{media.shortTitle}} 这类内容，最适合用哪个泛化表达？",
        answer: "a classic console game",
        options: [
          {
            text: "a classic console game",
            explain: "classic 是经典；console game 可以泛指主机/掌机平台游戏。"
          },
          {
            text: "a frontend build tool",
            explain: "frontend build tool 是前端构建工具，比如 Vite。"
          },
          {
            text: "a cup of coffee",
            explain: "a cup of coffee 是一杯咖啡，明显不是设备。"
          }
        ],
        cn: "{{media.shortTitle}} 这类经典主机/掌机游戏。",
        tip: "console game 是很实用的泛化说法；掌机可以再细说 handheld console。"
      },
      {
        question: "玩 {{media.shortTitle}} 时，你想说“这个游戏很难通关”，选哪句？",
        answer: "This game is hard to finish.",
        options: [
          {
            text: "This game is hard to finish.",
            explain: "hard to finish 表示很难完成/通关，适合各种经典游戏。"
          },
          {
            text: "This game is hard to drink.",
            explain: "drink 是喝，game 不能被喝，动词搭配错误。"
          },
          {
            text: "This game is hard to align.",
            explain: "align 是对齐，偏 CSS 布局，不是打 boss。"
          }
        ],
        cn: "{{media.shortTitle}} 这个游戏很难通关。",
        tip: "hard to + 动词原形：hard to finish, hard to beat, hard to learn。"
      }
    ],
    blank: [
      {
        sentence: ["I", "played", "{{media.shortTitle}}", "on", "a", "____."],
        answer: "console",
        bank: [
          { word: "console", explain: "console 是游戏主机；on a console 可以泛指在主机或掌机上玩。" },
          { word: "umbrella", explain: "umbrella 是雨伞，不能在雨伞上玩很多游戏。" },
          { word: "syntax", explain: "syntax 是语法，不是设备。" },
          { word: "drama", explain: "drama 是电视剧，不是游戏主机。" }
        ],
        cn: "我在游戏机上玩 {{media.shortTitle}}。",
        tip: "在某台设备上玩，用 on：on a console / on my PlayStation / on my phone。"
      },
      {
        sentence: ["{{media.shortTitle}}", "has", "great", "____."],
        answer: "gameplay",
        bank: [
          { word: "gameplay", explain: "gameplay 是玩法，适合评价各种游戏体验。" },
          { word: "coffee", explain: "coffee 是咖啡，不是游戏设计元素。" },
          { word: "metro", explain: "metro 是地铁，和游戏体验无关。" },
          { word: "button", explain: "button 是按钮，has great button 不自然。" }
        ],
        cn: "{{media.shortTitle}} 有很棒的玩法。",
        tip: "gameplay 是评价游戏时很常见的总称；动作游戏再细说 combat。"
      },
      {
        sentence: ["The", "controller", "feels", "____", "in", "my", "hands."],
        answer: "comfortable",
        bank: [
          { word: "comfortable", explain: "comfortable 表示舒服，适合形容手柄握感。" },
          { word: "crowded", explain: "crowded 是拥挤，形容地铁或人群，不形容手柄。" },
          { word: "cancelled", explain: "cancelled 是取消，不能形容握感。" },
          { word: "deployed", explain: "deployed 是已部署，偏项目上线。" }
        ],
        cn: "这个手柄拿在手里很舒服。",
        tip: "feels comfortable 是描述触感和使用感的高频表达。"
      }
    ],
    sentence: [
      {
        cn: "我喜欢从 PS1 玩到 PS3。",
        words: ["I", "enjoyed", "playing", "games", "from", "PS1", "to", "PS3"],
        answer: "I enjoyed playing games from PS1 to PS3.",
        pattern: "enjoyed playing 表示喜欢玩；from PS1 to PS3 表示从 PS1 到 PS3。",
        tip: "enjoy doing 比 enjoy to do 更自然。"
      },
      {
        cn: "{{media.shortTitle}} 给我留下了很深的印象。",
        words: ["{{media.shortTitle}}", "made", "a", "strong", "impression", "on", "me"],
        answer: "{{media.shortTitle}} made a strong impression on me.",
        pattern: "make a strong impression on me 表示给我留下深刻印象。",
        tip: "impression 是印象，不是 pressure 压力。"
      },
      {
        cn: "我喜欢有好故事的经典游戏。",
        words: ["I", "like", "classic", "games", "with", "good", "stories"],
        answer: "I like classic games with good stories.",
        pattern: "with good stories 放在 classic games 后面补充说明。",
        tip: "with 可以很方便地接特点：with good music, with hard bosses。"
      }
    ]
  },
  kids: {
    label: "亲子磨耳朵",
    keywords: "songs, Peppa, Disney",
    mediaPool: "kidsListening",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    caption: "用斑马英语儿歌、小猪佩奇、小鼠波波、迪士尼动画、海底小纵队做轻输入。",
    visualTags: ["Peppa Pig", "Maisy", "Disney", "Octonauts"],
    materials: [
      "亲子内容的价值在节奏慢、句子短、重复多，适合磨耳朵。",
      "看动画不要背台词，先抓日常句型：Let's... / I can... / Where is...?",
      "和小孩一起看时，可以每集只挑 3 个句子跟读。"
    ],
    picture: [
      {
        question: "你最近常看 {{media.shortTitle}} 这类小孩英语内容，可以说：",
        answer: "I often watch children's English videos.",
        options: [
          {
            text: "I often watch children's English videos.",
            explain: "children's English videos 表示儿童英语视频，范围够宽。"
          },
          {
            text: "I often debug children's English videos.",
            explain: "debug 是调试代码，不适合看视频这个动作。"
          },
          {
            text: "I often cook children's English videos.",
            explain: "cook 是做饭，不能 cook videos。"
          }
        ],
        cn: "我经常看 {{media.shortTitle}} 这类儿童英语视频。",
        tip: "children's English videos 可以泛指儿歌、动画、启蒙内容。"
      },
      {
        question: "{{media.shortTitle}} 这类动画适合练什么？",
        answer: "simple daily English",
        options: [
          {
            text: "simple daily English",
            explain: "儿童动画句子短，最适合练简单日常英语。"
          },
          {
            text: "advanced database design",
            explain: "advanced database design 是高级数据库设计，明显不是动画重点。"
          },
          {
            text: "production deployment",
            explain: "production deployment 是生产发布，偏工作技术场景。"
          }
        ],
        cn: "{{media.shortTitle}} 这类动画适合练简单日常英语。",
        tip: "simple 不等于幼稚，它是口语自动化的基础。"
      },
      {
        question: "看到 {{media.shortTitle}} 这类“儿歌”，常用哪个词？",
        answer: "nursery rhyme",
        options: [
          {
            text: "nursery rhyme",
            explain: "nursery rhyme 是英文儿歌/童谣。"
          },
          {
            text: "merge request",
            explain: "merge request 是合并请求，偏 GitLab。"
          },
          {
            text: "layout issue",
            explain: "layout issue 是布局问题，偏前端。"
          }
        ],
        cn: "{{media.shortTitle}} 这类儿歌/童谣。",
        tip: "song 更宽泛；nursery rhyme 更像儿童童谣。"
      }
    ],
    blank: [
      {
        sentence: ["I", "watch", "{{media.shortTitle}}", "to", "learn", "simple", "____."],
        answer: "sentences",
        visualTags: ["Peppa Pig", "simple sentences", "daily English"],
        bank: [
          { word: "sentences", explain: "sentences 是句子，动画适合学简单句。" },
          { word: "branches", explain: "branches 是分支，偏 Git，不是动画学习目标。" },
          { word: "bosses", explain: "bosses 是 boss 复数，偏游戏。" },
          { word: "metros", explain: "metros 是地铁，和动画学习无关。" }
        ],
        cn: "我看 {{media.shortTitle}} 来学习简单句子。",
        tip: "learn simple sentences 是比 learn words 更完整的学习目标。"
      },
      {
        sentence: ["Nursery", "rhymes", "help", "me", "feel", "English", "____."],
        answer: "rhythm",
        bank: [
          { word: "rhythm", explain: "rhythm 是节奏，儿歌最能帮助感受英语节奏。" },
          { word: "permission", explain: "permission 是权限，偏系统功能。" },
          { word: "controller", explain: "controller 是手柄或控制器，偏游戏/技术。" },
          { word: "weather", explain: "weather 是天气，和儿歌节奏无关。" }
        ],
        cn: "儿歌帮助我感受英语节奏。",
        tip: "rhythm 的 th 不要读成 s；可以慢慢跟读。"
      },
      {
        sentence: ["{{media.shortTitle}}", "uses", "clear", "and", "simple", "____."],
        answer: "language",
        bank: [
          { word: "language", explain: "clear and simple language 是清楚简单的语言。" },
          { word: "coffee", explain: "coffee 是咖啡，不能和 clear/simple 搭配成语言学习点。" },
          { word: "layout", explain: "layout 是布局，不是动画角色使用的语言。" },
          { word: "branch", explain: "branch 是分支，偏 Git。" }
        ],
        cn: "{{media.shortTitle}} 使用清楚简单的语言。",
        tip: "language 是不可数名词，这里不用 languages。"
      }
    ],
    sentence: [
      {
        cn: "我和小孩一起看 {{media.shortTitle}}。",
        words: ["I", "watch", "{{media.shortTitle}}", "with", "my", "child"],
        answer: "I watch {{media.shortTitle}} with my child.",
        pattern: "watch + 内容 + with my child，表达和小孩一起看。",
        tip: "cartoon 可以表示卡通片，English cartoons 是英文动画。"
      },
      {
        cn: "儿歌可以帮助我练习发音。",
        words: ["Nursery", "rhymes", "can", "help", "me", "practice", "pronunciation"],
        answer: "Nursery rhymes can help me practice pronunciation.",
        pattern: "can help me practice + 名词，表示可以帮助我练习。",
        tip: "pronunciation 是发音，注意不是 pronounce；pronounce 是动词。"
      },
      {
        cn: "我每天只跟读三句。",
        words: ["I", "repeat", "only", "three", "sentences", "every", "day"],
        answer: "I repeat only three sentences every day.",
        pattern: "repeat + 数量 + sentences；every day 放句尾。",
        tip: "跟读可以说 repeat，也可以说 shadow。"
      }
    ]
  },
  culture: {
    label: "粤语 + 音乐",
    keywords: "Cantonese, songs, rhythm",
    mediaPool: "musicClassics",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=80",
    caption: "用粤语语感、港澳台歌手、经典粤语歌、国语歌和 80 后常听歌曲练英语节奏。",
    visualTags: ["Cantopop", "Mandopop", "Hong Kong", "Taiwan"],
    materials: [
      "粤语尾音意识强，可以迁移到英语 final consonants，比如 work、fixed、project。",
      "听歌重点练节奏、歌手/歌名介绍和个人感受，不把歌词当语法课本。",
      "表达喜好时，用 I like listening to... / This brings back memories / Music helps me..."
    ],
    picture: [
      {
        question: "港澳台音乐记忆 {{media.shortTitle}}，可以怎么介绍？",
        answer: "I like listening to {{media.shortTitle}}.",
        options: [
          {
            text: "I like listening to {{media.shortTitle}}.",
            explain: "I like listening to... 可以介绍歌手、乐队或歌曲。"
          },
          {
            text: "I like changing database tables.",
            explain: "changing database tables 是改数据库表，不是音乐语境。"
          },
          {
            text: "I like waiting in long queues.",
            explain: "waiting in long queues 是排长队，语义不相关。"
          }
        ],
        cn: "我喜欢听 {{media.shortTitle}}。",
        tip: "不确定是歌名还是歌手时，用 I like listening to... 最稳。"
      },
      {
        question: "{{media.shortTitle}} 让你想起以前，选哪句？",
        answer: "This brings back old memories.",
        options: [
          {
            text: "This brings back old memories.",
            explain: "bring back memories 表示勾起回忆，歌手和歌曲都适用。"
          },
          {
            text: "This deploys old memories.",
            explain: "deploy 是部署项目，不能搭配 memories。"
          },
          {
            text: "This fixes old memories.",
            explain: "fix 是修复，不是勾起回忆。"
          }
        ],
        cn: "{{media.shortTitle}} 勾起旧回忆。",
        tip: "bring back memories 是讲怀旧音乐非常好用的表达。"
      },
      {
        question: "听 {{media.shortTitle}} 可以帮你练英语节奏，选哪句？",
        answer: "Music helps me practice English rhythm.",
        options: [
          {
            text: "Music helps me practice English rhythm.",
            explain: "rhythm 是节奏，音乐正好帮助练英语节奏。"
          },
          {
            text: "Music helps me delete English rhythm.",
            explain: "delete 是删除，语义不对。"
          },
          {
            text: "Music helps me deploy English rhythm.",
            explain: "deploy 是部署项目，不能部署节奏。"
          }
        ],
        cn: "{{media.shortTitle}} 这类音乐帮助我练习英语节奏。",
        tip: "help me practice... 是很实用的学习表达。"
      }
    ],
    blank: [
      {
        sentence: ["{{media.shortTitle}}", "is", "part", "of", "my", "music", "____."],
        answer: "memories",
        bank: [
          { word: "memories", explain: "music memories 表示音乐回忆，歌手和歌曲都能搭配。" },
          { word: "layout", explain: "layout 是布局，不是音乐回忆。" },
          { word: "metro", explain: "metro 是地铁，不是音乐内容。" },
          { word: "button", explain: "button 是按钮，不是音乐内容。" }
        ],
        cn: "{{media.shortTitle}} 是我的音乐回忆之一。",
        tip: "memories 是复数，old memories 表示旧回忆。"
      },
      {
        sentence: ["I", "grew", "up", "listening", "to", "classic", "____."],
        answer: "songs",
        bank: [
          { word: "songs", explain: "songs 是歌曲，listening to classic songs 很自然。" },
          { word: "requests", explain: "requests 是请求，偏接口，不是听的内容。" },
          { word: "buttons", explain: "buttons 是按钮，不能 listening to buttons。" },
          { word: "styles", explain: "styles 是样式，不是听歌内容。" }
        ],
        cn: "我从小听 {{media.shortTitle}} 这类经典音乐长大。",
        tip: "grew up listening to... 表示从小听某类内容长大。"
      },
      {
        sentence: ["Music", "helps", "me", "practice", "English", "____."],
        answer: "rhythm",
        bank: [
          { word: "rhythm", explain: "rhythm 是节奏，音乐和语言节奏直接相关。" },
          { word: "permission", explain: "permission 是权限，偏系统功能。" },
          { word: "metro", explain: "metro 是地铁，和音乐节奏无关。" },
          { word: "screen", explain: "screen 是屏幕，不是音乐训练点。" }
        ],
        cn: "音乐帮助我练习英语节奏。",
        tip: "rhythm 拼写难，可以先记 r-h-y-th-m。"
      }
    ],
    sentence: [
      {
        cn: "我喜欢听 {{media.shortTitle}}。",
        words: ["I", "like", "listening", "to", "{{media.shortTitle}}"],
        answer: "I like listening to {{media.shortTitle}}.",
        pattern: "like listening to + 歌手/乐队/歌曲，表示喜欢听某个音乐内容。",
        tip: "listen 后面接对象要加 to：listen to music。"
      },
      {
        cn: "{{media.shortTitle}} 勾起我的旧回忆。",
        words: ["{{media.shortTitle}}", "brings", "back", "old", "memories"],
        answer: "{{media.shortTitle}} brings back old memories.",
        pattern: "音乐名/歌手名 + brings back + memories，表示勾起回忆。",
        tip: "memory 是单数，memories 是复数回忆。"
      },
      {
        cn: "经典歌曲帮助我感受英语节奏。",
        words: ["Classic", "songs", "help", "me", "feel", "English", "rhythm"],
        answer: "Classic songs help me feel English rhythm.",
        pattern: "Classic songs 是主语；help me feel 表示帮助我感受。",
        tip: "rhythm 是节奏，听歌时重点练这个。"
      }
    ]
  }
};

const topicOrder = Object.keys(topics);
const defaultTopic = "arcade";

const state = {
  mode: "picture",
  topic: topics[defaultTopic] ? defaultTopic : topicOrder[0],
  index: 0,
  mediaVersion: 0,
  score: 0,
  answeredKeys: new Set(JSON.parse(localStorage.getItem("answeredKeys") || "[]")),
  todayKeys: new Set(JSON.parse(localStorage.getItem(getTodayStorageKey()) || "[]"))
};

const elements = {
  modeTabs: document.querySelectorAll(".tab-button"),
  lessonList: document.querySelector("#lesson-list"),
  topic: document.querySelector("#exercise-topic"),
  title: document.querySelector("#exercise-title"),
  onlineStatus: document.querySelector("#online-status"),
  content: document.querySelector("#exercise-content"),
  speak: document.querySelector("#speak-button"),
  onlineRefresh: document.querySelector("#online-refresh-button"),
  reset: document.querySelector("#reset-button"),
  next: document.querySelector("#next-button"),
  score: document.querySelector("#today-score"),
  progress: document.querySelector("#progress-bar"),
  encouragement: document.querySelector("#encouragement"),
  practiceControls: document.querySelector("#practice-controls"),
  drawerToggle: document.querySelector("#drawer-toggle"),
  drawerSummary: document.querySelector("#drawer-summary"),
  drawerClose: document.querySelector("#drawer-close"),
  drawerBackdrop: document.querySelector("#drawer-backdrop")
};

const modeTitles = {
  picture: "看图选择正确英文",
  blank: "填空练习：补上关键词",
  sentence: "造句训练：把词组装成句子"
};

const blankPlaceholder = "____";
const onlineAnalysisCache = new Map();
const mediaPickCache = new Map();
const lastMediaByPool = new Map();
const mobileControlsQuery = window.matchMedia("(max-width: 600px)");
let currentDraggedChip = null;
let pointerDraggedChip = null;
let suppressNextChipClick = false;

function getCurrentList() {
  return topics[state.topic][state.mode];
}

function getRawCurrentExercise() {
  const list = getCurrentList();
  return list[state.index % list.length];
}

function getCurrentExercise() {
  const exercise = getRawCurrentExercise();
  return resolveExerciseValue(exercise, getExerciseMedia(exercise));
}

function getAnswerKey() {
  return `${state.topic}-${state.mode}-${state.index}`;
}

function getCurrentQuestionOrdinal() {
  const topic = topics[state.topic];
  const poolLength = mediaPools[topic.mediaPool]?.length || getCurrentList().length;
  const modeIndex = ["picture", "blank", "sentence"].indexOf(state.mode);
  const modeOffset = Math.floor(poolLength / 3) * Math.max(modeIndex, 0);
  return state.index + modeOffset;
}

function getCurrentModeQuestionCount() {
  const topic = topics[state.topic];
  const poolLength = mediaPools[topic.mediaPool]?.length || 0;
  return Math.max(getCurrentList().length, Math.min(poolLength, minOnlineItemsPerTopic));
}

function getTopicOnlineState(topicKey = state.topic) {
  if (!onlineTopicState[topicKey]) {
    onlineTopicState[topicKey] = {
      loading: false,
      loadedAt: null,
      count: 0,
      error: "",
      requestId: 0
    };
  }
  return onlineTopicState[topicKey];
}

function updateOnlineStatus() {
  const topicState = getTopicOnlineState();
  if (elements.onlineRefresh) {
    elements.onlineRefresh.disabled = topicState.loading;
  }
  if (!elements.onlineStatus) return;

  if (topicState.loading) {
    elements.onlineStatus.textContent = "题源：正在联网查询 Wikipedia / Wikimedia...";
    return;
  }

  if (topicState.loadedAt) {
    elements.onlineStatus.textContent =
      `题源：实时联网 ${topicState.count} 条，${formatClock(topicState.loadedAt)} 更新`;
    return;
  }

  if (topicState.error) {
    elements.onlineStatus.textContent =
      `题源：联网失败，当前使用 ${topicState.count} 条备用题源。原因：${topicState.error}`;
    return;
  }

  elements.onlineStatus.textContent = "题源：准备联网查询，离线时会使用本地备份。";
}

function formatClock(date) {
  return date.toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

function getTodayStorageKey() {
  return `answeredKeys-${new Date().toISOString().slice(0, 10)}`;
}

function normalizeText(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.!?。！？,，]/g, "")
    .replace(/\s+/g, " ");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveExerciseValue(value, media) {
  if (typeof value === "string") return resolveMediaTokens(value, media);
  if (Array.isArray(value)) return value.map((item) => resolveExerciseValue(item, media));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, resolveExerciseValue(item, media)])
    );
  }
  return value;
}

function resolveMediaTokens(value, media) {
  if (!media) return value;
  return value.replace(/\{\{media\.([a-zA-Z]+)\}\}/g, (_, key) => getMediaToken(media, key));
}

function getMediaToken(media, key) {
  if (media?.[key]) return media[key];
  const fallbackTokens = {
    quote: "唔好放弃",
    quoteEnglish: "Do not give up.",
    artist: "the singer",
    contentLabel: "节目"
  };
  return fallbackTokens[key] || "";
}

function getExerciseMedia(exercise = getRawCurrentExercise()) {
  const topic = topics[state.topic];
  const hasExercisePool = Object.prototype.hasOwnProperty.call(exercise, "mediaPool");
  const poolName = hasExercisePool ? exercise.mediaPool : topic.mediaPool;

  if (!poolName) return null;

  const cacheKey = `${state.topic}-${state.mode}-${state.index}-${poolName}`;
  if (!mediaPickCache.has(cacheKey)) {
    mediaPickCache.set(cacheKey, pickMediaFromPool(poolName, getCurrentQuestionOrdinal()));
  }
  return mediaPickCache.get(cacheKey);
}

function pickMediaFromPool(poolName, ordinal = 0) {
  const pool = mediaPools[poolName] || [];
  if (pool.length === 0) return null;

  const selected = pool[ordinal % pool.length];
  lastMediaByPool.set(poolName, selected.id);
  return selected;
}

function refreshMedia() {
  state.mediaVersion += 1;
}

async function loadOnlineTopic(topicKey = state.topic, force = false) {
  const topic = topics[topicKey];
  const sourceConfig = onlineTopicSources[topicKey];
  if (!topic || !sourceConfig) return;

  const topicState = getTopicOnlineState(topicKey);
  if (topicState.loading || (!force && topicState.loadedAt)) {
    updateOnlineStatus();
    return;
  }

  const requestId = Date.now();
  topicState.loading = true;
  topicState.error = "";
  topicState.requestId = requestId;
  updateOnlineStatus();

  try {
    const onlineItems = await fetchOnlineTopicMedia(topicKey, force);
    if (topicState.requestId !== requestId) return;
    if (onlineItems.length < 3) {
      throw new Error("在线素材不足");
    }

    const mergedItems = ensureUniqueMediaImages(mergeMediaPool(
      onlineItems,
      localMediaPools[topic.mediaPool] || []
    ), topicKey).slice(0, minOnlineItemsPerTopic);
    mediaPools[topic.mediaPool] = mergedItems;
    mediaPickCache.clear();
    topicState.loading = false;
    topicState.loadedAt = new Date();
    topicState.count = mergedItems.length;
    topicState.error = "";
  } catch (error) {
    if (topicState.requestId !== requestId) return;
    const sourceOnlyItems = buildSourceOnlyMedia(topicKey);
    mediaPools[topic.mediaPool] = ensureUniqueMediaImages(mergeMediaPool(
      sourceOnlyItems,
      localMediaPools[topic.mediaPool] || []
    ), topicKey).slice(0, minOnlineItemsPerTopic);
    mediaPickCache.clear();
    topicState.loading = false;
    topicState.loadedAt = null;
    topicState.count = mediaPools[topic.mediaPool].length;
    topicState.error = getReadableError(error);
  }

  if (state.topic === topicKey) {
    render();
  } else {
    updateOnlineStatus();
  }
}

async function fetchOnlineTopicMedia(topicKey, force = false) {
  const sourceConfig = onlineTopicSources[topicKey];
  const sourceItems = getSourceItems(sourceConfig);
  const shift = force ? Math.floor(Math.random() * sourceItems.length) : 0;
  const rotatedItems = rotateItems(sourceItems, shift);
  const pages = await fetchWikipediaPages(
    rotatedItems.map((item) => item.title),
    sourceConfig.wiki || "en"
  );
  const pagesWithImages = await hydrateMissingWikipediaImages(
    pages,
    topicKey,
    sourceConfig.wiki || "en"
  );
  return pagesWithImages
    .map((page, index) =>
      mapWikipediaPageToMedia(page, topicKey, rotatedItems[index], index)
    );
}

function getSourceItems(sourceConfig) {
  if (sourceConfig.items) return sourceConfig.items;
  return sourceConfig.titles.map((title) => ({ title }));
}

async function fetchWikipediaPages(titles, wiki = "en") {
  const params = new URLSearchParams({
    action: "query",
    titles: titles.join("|"),
    redirects: "1",
    prop: "pageimages|extracts|info|images",
    inprop: "url",
    piprop: "thumbnail",
    pithumbsize: "900",
    imlimit: "max",
    exintro: "1",
    explaintext: "1",
    format: "json",
    origin: "*"
  });
  const response = await fetch(`https://${wiki}.wikipedia.org/w/api.php?${params}`);
  const text = await response.text();

  if (!response.ok || !text.trim().startsWith("{")) {
    throw new Error(text.trim().slice(0, 80) || `HTTP ${response.status}`);
  }

  const data = JSON.parse(text);
  const normalizedTitles = new Map((data.query?.normalized || []).map((item) => [item.from, item.to]));
  const redirectTitles = new Map((data.query?.redirects || []).map((item) => [item.from, item.to]));
  const pagesByTitle = new Map(
    Object.values(data.query?.pages || {}).map((page) => [normalizeTitleForLookup(page.title), page])
  );

  return titles.map((title) => {
    const normalized = resolveWikipediaTitle(title, normalizedTitles, redirectTitles);
    return pagesByTitle.get(normalizeTitleForLookup(normalized)) || { title, missing: true };
  });
}

function resolveWikipediaTitle(title, normalizedTitles, redirectTitles) {
  let resolved = normalizedTitles.get(title) || title;
  resolved = redirectTitles.get(resolved) || resolved;
  return resolved;
}

function normalizeTitleForLookup(title) {
  return String(title || "").replace(/_/g, " ").trim().toLowerCase();
}

async function hydrateMissingWikipediaImages(pages, topicKey, wiki = "en") {
  const pagesNeedingImages = pages.filter((page) => shouldHydrateWikipediaImages(page));
  if (pagesNeedingImages.length === 0) return pages;

  const candidateTitles = [
    ...new Set(
      pagesNeedingImages.flatMap((page) =>
        page.images
          .map((image) => image.title)
          .filter((title) => getWikipediaImageScore(title, topicKey) > 0)
      )
    )
  ];
  if (candidateTitles.length === 0) return pages;

  try {
    const imageInfoByTitle = await fetchWikipediaImageInfo(candidateTitles, wiki);
    return pages.map((page) => {
      if (page.thumbnail?.source || !page.images?.length) return page;

      const selectedImage = pickWikipediaImage(page.images, imageInfoByTitle, topicKey);
      if (!selectedImage) return page;

      return {
        ...page,
        fallbackThumbnail: selectedImage.url,
        fallbackImageTitle: selectedImage.title,
        fallbackImageSourceUrl: selectedImage.descriptionUrl,
        fallbackImageFit: getWikipediaImageFit(selectedImage.title)
      };
    });
  } catch (error) {
    console.warn("Wikipedia image lookup failed", error);
    return pages;
  }
}

function shouldHydrateWikipediaImages(page) {
  return Boolean(
    page.images?.length &&
      (!page.thumbnail?.source || isWeakWikipediaThumbnail(page.thumbnail.source))
  );
}

function isWeakWikipediaThumbnail(url) {
  const imageUrl = String(url || "").toLowerCase();
  return [
    "chinesedishlogo",
    "question_book",
    "symbol_category",
    "orthographic_projection",
    "flag_of_",
    "ambox",
    "disambig",
    "commons-logo",
    "wikiquote-logo",
    "wiktionary-logo",
    "wikisource-logo",
    "wikinews-logo",
    "wikivoyage-logo"
  ].some((keyword) => imageUrl.includes(keyword));
}

async function fetchWikipediaImageInfo(fileTitles, wiki = "en") {
  const imageInfoByTitle = new Map();
  const chunks = chunkItems(fileTitles, 40);

  for (const chunk of chunks) {
    const params = new URLSearchParams({
      action: "query",
      titles: chunk.join("|"),
      prop: "imageinfo",
      iiprop: "url|mime|size",
      iiurlwidth: "900",
      format: "json",
      origin: "*"
    });
    const response = await fetch(`https://${wiki}.wikipedia.org/w/api.php?${params}`);
    const text = await response.text();

    if (!response.ok || !text.trim().startsWith("{")) {
      throw new Error(text.trim().slice(0, 80) || `HTTP ${response.status}`);
    }

    const data = JSON.parse(text);
    Object.values(data.query?.pages || {}).forEach((page) => {
      const info = page.imageinfo?.[0];
      const url = info?.thumburl || info?.url;
      if (!url) return;

      imageInfoByTitle.set(normalizeTitleForLookup(page.title), {
        title: page.title,
        url,
        descriptionUrl: info.descriptionurl,
        mime: info.mime,
        width: info.thumbwidth || info.width,
        height: info.thumbheight || info.height
      });
    });
  }

  return imageInfoByTitle;
}

function pickWikipediaImage(images, imageInfoByTitle, topicKey) {
  return images
    .map((image) => {
      const info = imageInfoByTitle.get(normalizeTitleForLookup(image.title));
      if (!info) return null;
      return {
        ...info,
        score: getWikipediaImageScore(image.title, topicKey)
      };
    })
    .filter(Boolean)
    .sort((left, right) => right.score - left.score)[0];
}

function getWikipediaImageScore(title, topicKey) {
  const fileName = String(title || "").replace(/^File:/i, "").toLowerCase();
  if (!fileName || isWikipediaUtilityImage(fileName)) return 0;

  const gameTopic = topicKey === "arcade" || topicKey === "console";
  const gameMatches = [
    ["screenshot", 120],
    ["gameplay", 112],
    ["title screen", 108],
    ["characters", 96],
    ["character", 92],
    ["cover", 88],
    ["box", 84],
    ["poster", 78],
    ["flyer", 76],
    ["cabinet", 74],
    ["logo", 70],
    ["arcade", 64]
  ];
  const generalMatches = [
    ["cuisine", 96],
    ["food", 94],
    ["dish", 92],
    ["hotpot", 90],
    ["oyster", 88],
    ["tofu", 86],
    ["yingge", 85],
    ["tea", 84],
    ["screenshot", 90],
    ["poster", 84],
    ["bridge", 84],
    ["cover", 82],
    ["volume", 82],
    ["temple", 82],
    ["park", 80],
    ["tvb", 80],
    ["street", 78],
    ["logo", 78],
    ["album", 76],
    ["airport", 76],
    ["single", 74],
    ["station", 74],
    ["photo", 70],
    ["manga", 70],
    ["opera", 70],
    ["dance", 68],
    ["title", 66]
  ];
  const matches = gameTopic ? gameMatches : generalMatches;
  const matchedScore = matches.find(([keyword]) => fileName.includes(keyword))?.[1];

  if (matchedScore) return matchedScore;
  if (/\.(png|jpe?g|webp)$/i.test(fileName)) return gameTopic ? 42 : 36;
  return 0;
}

function isWikipediaUtilityImage(fileName) {
  return [
    "ambox",
    "chinesedishlogo",
    "question book",
    "wikidata",
    "commons-logo",
    "wikiquote-logo",
    "wiktionary-logo",
    "wikisource-logo",
    "wikinews-logo",
    "wikivoyage-logo",
    "flag of",
    "orthographic projection",
    "global thinking",
    "edit-clear",
    "oojs",
    "padlock",
    "semi-protection",
    "symbol",
    "icon",
    "stub",
    "disambig",
    "replace this image",
    "no image"
  ].some((keyword) => fileName.includes(keyword));
}

function getWikipediaImageFit(title) {
  return "contain";
}

function chunkItems(items, size) {
  const chunks = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}

function mapWikipediaPageToMedia(page, topicKey, sourceItem = {}, index = 0) {
  const rawTitle = page.title || sourceItem.title || "Online source";
  const shortTitle = sourceItem.shortTitle || sourceItem.displayTitle || cleanOnlineTitle(rawTitle);
  const title = sourceItem.displayTitle || shortTitle;
  const sourceConfig = onlineTopicSources[topicKey];
  const summary = compactText(page.extract || `Online source about ${shortTitle}.`, 112);
  const pageThumbnail = page.thumbnail?.source || "";
  const wikipediaThumbnail = page.fallbackThumbnail || (isWeakWikipediaThumbnail(pageThumbnail) ? "" : pageThumbnail);

  return {
    id: `wiki-${page.pageid || normalizeText(title)}`,
    title,
    shortTitle,
    caption: `实时题源：${summary}`,
    tags: buildOnlineTags([...sourceConfig.tags, sourceItem.contentLabel || ""].filter(Boolean), shortTitle),
    imageFit: "contain",
    kind: "online",
    thumbnail: wikipediaThumbnail || sourceItem.thumbnail || createOnlineCardImage(topicKey, shortTitle, index),
    sourceUrl: page.fullurl || sourceItem.sourceUrl || `https://en.wikipedia.org/wiki/${encodeURIComponent(rawTitle)}`,
    imageSourceUrl: page.fallbackImageSourceUrl || "",
    quote: sourceItem.quote || "",
    quoteEnglish: sourceItem.quoteEnglish || "",
    artist: sourceItem.artist || "",
    contentLabel: sourceItem.contentLabel || ""
  };
}

function cleanOnlineTitle(title) {
  return String(title)
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function buildOnlineTags(baseTags, title) {
  return [...new Set([title, ...baseTags])].slice(0, 4);
}

function createOnlineCardImage(topicKey, title, index) {
  const palettes = [
    ["#087f7a", "#e7a72c"],
    ["#3467d6", "#e95b4d"],
    ["#1c2430", "#2f9e44"],
    ["#8f2f25", "#f6c85f"]
  ];
  const [start, end] = palettes[index % palettes.length];
  const label = topics[topicKey]?.label || "Online source";
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="${start}"/>
          <stop offset="1" stop-color="${end}"/>
        </linearGradient>
      </defs>
      <rect width="900" height="560" fill="url(#bg)"/>
      <rect x="42" y="42" width="816" height="476" rx="28" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.42)" stroke-width="3"/>
      <text x="72" y="122" fill="#fff" font-size="34" font-family="Arial, sans-serif" font-weight="700">${escapeSvgText(label)}</text>
      <text x="72" y="280" fill="#fff" font-size="58" font-family="Arial, sans-serif" font-weight="800">${escapeSvgText(compactText(title, 28))}</text>
      <text x="72" y="428" fill="rgba(255,255,255,0.86)" font-size="28" font-family="Arial, sans-serif">实时联网题源 #${index + 1}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function escapeSvgText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function compactText(value, maxLength) {
  const text = String(value).replace(/\s+/g, " ").trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trim()}...`;
}

function rotateItems(items, shift) {
  if (items.length === 0) return items;
  const offset = shift % items.length;
  return [...items.slice(offset), ...items.slice(0, offset)];
}

function mergeMediaPool(primary, fallback) {
  const seen = new Set();
  return [...primary, ...fallback].filter((item) => {
    const key = item.id || item.title || item.shortTitle;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function ensureUniqueMediaImages(items, topicKey) {
  const seen = new Set();
  return items.map((item, index) => {
    if (!item.thumbnail || seen.has(item.thumbnail)) {
      const thumbnail = createOnlineCardImage(topicKey, item.shortTitle || item.title, index);
      seen.add(thumbnail);
      return { ...item, thumbnail };
    }
    seen.add(item.thumbnail);
    return item;
  });
}

function buildSourceOnlyMedia(topicKey) {
  const sourceConfig = onlineTopicSources[topicKey];
  return getSourceItems(sourceConfig).map((sourceItem, index) =>
    mapWikipediaPageToMedia(
      { title: sourceItem.title, missing: true },
      topicKey,
      sourceItem,
      index
    )
  );
}

function getReadableError(error) {
  const message = error?.message || "unknown error";
  if (message.includes("too many requests")) return "请求太频繁";
  if (message.includes("Failed to fetch")) return "网络请求失败";
  return compactText(message, 32);
}

function hasBlankPlaceholder(part) {
  return String(part).includes(blankPlaceholder);
}

function fillBlankPlaceholder(part, answer) {
  return String(part).replaceAll(blankPlaceholder, answer);
}

function renderBlankToken(part) {
  if (!hasBlankPlaceholder(part)) {
    return `<span>${escapeHtml(part)}</span>`;
  }

  const [before, ...afterParts] = String(part).split(blankPlaceholder);
  const after = afterParts.join(blankPlaceholder);

  return `
    <span class="blank-slot">
      ${before ? `<span>${escapeHtml(before)}</span>` : ""}
      <span class="blank-answer-slot answer-zone is-empty" data-word="" role="button" tabindex="0" aria-label="填空答案">
        <span class="slot-placeholder">拖入答案</span>
      </span>
      ${after ? `<span>${escapeHtml(after)}</span>` : ""}
    </span>
  `;
}

function renderWordChip(word, index, options = {}) {
  const { className = "", shortcut = true, source = "bank", tokenId = "" } = options;
  const shortcutMarkup = shortcut
    ? `<kbd class="shortcut-badge">${index + 1}</kbd>`
    : "";
  const shortcutAttr = shortcut
    ? ` aria-keyshortcuts="${index + 1}"`
    : "";
  const tokenAttr = tokenId
    ? ` data-token-id="${escapeHtml(tokenId)}"`
    : "";
  const classes = ["word-chip", className].filter(Boolean).join(" ");

  return `
    <button class="${classes}" type="button" data-word="${escapeHtml(word)}" data-drag-source="${escapeHtml(source)}"${tokenAttr}${shortcutAttr}>
      <span>${escapeHtml(word)}</span>
      ${shortcutMarkup}
    </button>
  `;
}

function renderAnswerChip(word, className = "", options = {}) {
  return renderWordChip(word, 0, {
    className: ["answer-chip", className].filter(Boolean).join(" "),
    shortcut: false,
    source: "answer",
    tokenId: options.tokenId || ""
  });
}

function setupDraggableChips(root = elements.content) {
  root.querySelectorAll(".word-chip[data-word]").forEach((chip) => {
    if (chip.disabled || chip.dataset.dragReady === "true") return;
    chip.dataset.dragReady = "true";
    chip.draggable = false;
    chip.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      const isUsedBankChip =
        chip.closest(".word-bank") &&
        (chip.classList.contains("used") || chip.getAttribute("aria-disabled") === "true");
      if (isUsedBankChip) return;
      clearPointerDragState();
      pointerDraggedChip = {
        element: chip,
        word: chip.dataset.word,
        tokenId: chip.dataset.tokenId || "",
        source: chip.dataset.dragSource || "bank",
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        preview: null,
        moved: false
      };
      chip.setPointerCapture?.(event.pointerId);
    });
    chip.addEventListener("dragstart", (event) => {
      const isUsedBankChip =
        chip.closest(".word-bank") &&
        (chip.classList.contains("used") || chip.getAttribute("aria-disabled") === "true");
      if (isUsedBankChip) {
        event.preventDefault();
        return;
      }
      const payload = {
        word: chip.dataset.word,
        tokenId: chip.dataset.tokenId || "",
        source: chip.dataset.dragSource || "bank"
      };
      currentDraggedChip = {
        element: chip,
        ...payload
      };
      chip.classList.add("dragging");
      event.dataTransfer.effectAllowed = "copyMove";
      event.dataTransfer.setData("text/plain", chip.dataset.word);
      event.dataTransfer.setData("application/x-word-chip", JSON.stringify(payload));
    });
    chip.addEventListener("dragend", () => {
      clearCurrentDragState();
    });
  });
}

function setupSortableWordBank(bank) {
  setupDraggableChips(bank);
  bank.addEventListener("dragover", (event) => {
    if (!currentDraggedChip?.element || !bank.contains(currentDraggedChip.element)) return;
    event.preventDefault();
    const reference = getDropReference(bank, event.clientX, event.clientY);
    if (reference) {
      bank.insertBefore(currentDraggedChip.element, reference);
    } else {
      bank.append(currentDraggedChip.element);
    }
  });
  bank.addEventListener("drop", (event) => {
    if (!currentDraggedChip?.element || !bank.contains(currentDraggedChip.element)) return;
    event.preventDefault();
    setupDraggableChips(bank);
    clearCurrentDragState();
  });
}

function getDropReference(container, x, y) {
  return [...container.querySelectorAll(".word-chip:not(.dragging)")].find((chip) => {
    const rect = chip.getBoundingClientRect();
    const beforeRow = y < rect.top + rect.height * 0.5;
    const sameRowBeforeChip = y <= rect.bottom && x < rect.left + rect.width * 0.5;
    return beforeRow || sameRowBeforeChip;
  });
}

function getDropIndex(container, x, y) {
  const chips = [...container.querySelectorAll(".word-chip:not(.dragging)")];
  const reference = getDropReference(container, x, y);
  return reference ? chips.indexOf(reference) : chips.length;
}

function getDragPayload(event) {
  const encoded = event.dataTransfer?.getData("application/x-word-chip");
  if (encoded) {
    try {
      const payload = JSON.parse(encoded);
      if (payload.word) return payload;
    } catch (error) {
      console.warn("Word chip drag payload failed", error);
    }
  }

  const word = event.dataTransfer?.getData("text/plain") || currentDraggedChip?.word || "";
  return word
    ? {
        word,
        tokenId: currentDraggedChip?.tokenId || "",
        source: currentDraggedChip?.source || ""
      }
    : null;
}

function setupSingleAnswerDrop(zone, onWord) {
  zone.addEventListener("dragover", (event) => {
    if (!currentDraggedChip?.word) return;
    event.preventDefault();
    zone.classList.add("is-drop-target");
  });
  zone.addEventListener("dragleave", (event) => {
    if (!zone.contains(event.relatedTarget)) {
      zone.classList.remove("is-drop-target");
    }
  });
  zone.addEventListener("drop", (event) => {
    const payload = getDragPayload(event);
    if (!payload?.word) return;
    event.preventDefault();
    zone.classList.remove("is-drop-target");
    onWord(payload.word);
    clearCurrentDragState();
  });
}

function clearDropHighlights() {
  document.querySelectorAll(".is-drop-target").forEach((item) => {
    item.classList.remove("is-drop-target");
  });
}

function clearCurrentDragState() {
  currentDraggedChip?.element?.classList.remove("dragging");
  currentDraggedChip = null;
  clearDropHighlights();
}

function createPointerDragPreview(event) {
  if (!pointerDraggedChip || pointerDraggedChip.preview) return;
  const source = pointerDraggedChip.element;
  const rect = source.getBoundingClientRect();
  const preview = source.cloneNode(true);

  preview.classList.remove("dragging");
  preview.classList.add("drag-preview");
  preview.setAttribute("aria-hidden", "true");
  preview.style.width = `${rect.width}px`;
  preview.style.height = `${rect.height}px`;
  document.body.append(preview);
  pointerDraggedChip.preview = preview;
  document.body.classList.add("is-pointer-dragging");
  movePointerDragPreview(event.clientX, event.clientY);
}

function movePointerDragPreview(x, y) {
  if (!pointerDraggedChip?.preview) return;
  pointerDraggedChip.preview.style.transform =
    `translate3d(${Math.round(x)}px, ${Math.round(y - 12)}px, 0) translate(-50%, -100%)`;
}

function handlePointerChipMove(event) {
  if (!pointerDraggedChip) return;
  if (event.pointerId !== pointerDraggedChip.pointerId) return;

  const deltaX = Math.abs(event.clientX - pointerDraggedChip.startX);
  const deltaY = Math.abs(event.clientY - pointerDraggedChip.startY);
  if (!pointerDraggedChip.moved && deltaX + deltaY < 8) return;

  event.preventDefault();
  createPointerDragPreview(event);
  pointerDraggedChip.moved = true;
  pointerDraggedChip.element.classList.add("dragging");
  movePointerDragPreview(event.clientX, event.clientY);
  highlightPointerDropTarget(event.clientX, event.clientY);
}

function handlePointerChipUp(event) {
  if (!pointerDraggedChip) return;
  if (event.pointerId !== pointerDraggedChip.pointerId) return;

  if (pointerDraggedChip.moved) {
    event.preventDefault();
    suppressNextChipClick = true;
    handlePointerChipDrop(event.clientX, event.clientY);
  }

  clearPointerDragState();
}

function handlePointerChipDrop(x, y) {
  const target = document.elementFromPoint(x, y);
  if (!target || !pointerDraggedChip?.word) return false;

  const blankSlot = target.closest(".blank-answer-slot");
  if (blankSlot) {
    setBlankAnswer(pointerDraggedChip.word, blankSlot);
    return true;
  }

  const pictureZone = target.closest(".picture-answer-zone");
  if (pictureZone) {
    setPictureAnswer(pointerDraggedChip.word);
    return true;
  }

  const chosenBox = target.closest(".chosen-words");
  if (chosenBox) {
    chosenBox.dispatchEvent(
      new CustomEvent("word-drop", {
        detail: {
          word: pointerDraggedChip.word,
          tokenId: pointerDraggedChip.tokenId || "",
          x,
          y
        }
      })
    );
    return true;
  }

  const wordBank = target.closest(".word-bank");
  if (wordBank && wordBank.contains(pointerDraggedChip.element)) {
    const reference = getDropReference(wordBank, x, y);
    if (reference) {
      wordBank.insertBefore(pointerDraggedChip.element, reference);
    } else {
      wordBank.append(pointerDraggedChip.element);
    }
    return true;
  }

  return false;
}

function highlightPointerDropTarget(x, y) {
  clearDropHighlights();
  const target = document.elementFromPoint(x, y);
  const dropTarget = target?.closest?.(
    ".blank-answer-slot, .picture-answer-zone, .chosen-words"
  );
  dropTarget?.classList.add("is-drop-target");
}

function clearPointerDragState() {
  pointerDraggedChip?.preview?.remove();
  pointerDraggedChip?.element?.classList.remove("dragging");
  if (pointerDraggedChip?.pointerId !== undefined) {
    try {
      pointerDraggedChip.element.releasePointerCapture?.(pointerDraggedChip.pointerId);
    } catch (error) {
      // The pointer may already be released by the browser after a cancel.
    }
  }
  pointerDraggedChip = null;
  document.body.classList.remove("is-pointer-dragging");
  clearDropHighlights();
}

function markActiveBankChip(word) {
  elements.content.querySelectorAll(".word-bank .word-chip").forEach((chip) => {
    chip.classList.toggle("selected", normalizeText(chip.dataset.word) === normalizeText(word));
  });
}

function clearActiveBankChips() {
  elements.content.querySelectorAll(".word-bank .word-chip.selected").forEach((chip) => {
    chip.classList.remove("selected");
  });
}

function getCurrentVisual() {
  const topic = topics[state.topic];
  const rawExercise = getRawCurrentExercise();
  const media = getExerciseMedia(rawExercise);
  const exercise = resolveExerciseValue(rawExercise, media);

  return {
    image: exercise.image || media?.thumbnail || topic.image,
    imageFit: exercise.imageFit || media?.imageFit || topic.imageFit || "contain",
    caption: exercise.visualCaption || media?.caption || topic.caption,
    tags: exercise.visualTags || media?.tags || topic.visualTags || [],
    title: exercise.visualTitle || media?.title || "",
    shortTitle: media?.shortTitle || "",
    videoUrl: exercise.videoUrl || media?.videoUrl || media?.sourceUrl || "",
    kind: media?.kind || "image"
  };
}

function getTotalQuestionCount() {
  return Object.values(topics).reduce(
    (sum, topic) => sum + topic.picture.length + topic.blank.length + topic.sentence.length,
    0
  );
}

function updateProgress() {
  state.score = state.answeredKeys.size;
  const dailyTotal = 9;
  const dailyScore = Math.min(state.todayKeys.size, dailyTotal);
  elements.score.textContent = `${dailyScore} / ${dailyTotal}`;
  elements.progress.style.width = `${(dailyScore / dailyTotal) * 100}%`;

  if (dailyScore < 3) {
    elements.encouragement.textContent = "先完成 3 道看图选择题，热身一下。";
  } else if (dailyScore < 6) {
    elements.encouragement.textContent = "很好，现在加一点填空，把关键词练熟。";
  } else if (dailyScore < dailyTotal) {
    elements.encouragement.textContent = "最后做几句造句，把英语变成自己的表达。";
  } else {
    elements.encouragement.textContent = `今日目标完成。题库总进度：${state.score} / ${getTotalQuestionCount()}。`;
  }
}

function getShortModeTitle(mode = state.mode) {
  return (modeTitles[mode] || "").split("：")[0];
}

function updateDrawerSummary() {
  if (!elements.drawerSummary) return;
  const topic = topics[state.topic];
  elements.drawerSummary.textContent = `${topic.label} · ${getShortModeTitle()}`;
}

function isControlsDrawerOpen() {
  return document.body.classList.contains("controls-open");
}

function syncControlsDrawerAccessibility() {
  if (!elements.practiceControls) return;
  const shouldHideControls = mobileControlsQuery.matches && !isControlsDrawerOpen();
  elements.practiceControls.setAttribute("aria-hidden", String(shouldHideControls));
  elements.practiceControls.toggleAttribute("inert", shouldHideControls);
}

function setControlsDrawer(open, options = {}) {
  const shouldOpen = Boolean(open);
  document.body.classList.toggle("controls-open", shouldOpen);
  if (elements.drawerBackdrop) elements.drawerBackdrop.hidden = !shouldOpen;
  if (elements.drawerToggle) {
    elements.drawerToggle.setAttribute("aria-expanded", String(shouldOpen));
  }
  syncControlsDrawerAccessibility();

  if (shouldOpen) {
    elements.drawerClose?.focus({ preventScroll: true });
  } else if (options.restoreFocus) {
    elements.drawerToggle?.focus({ preventScroll: true });
  }
}

function closeControlsDrawerIfMobile() {
  if (mobileControlsQuery.matches) setControlsDrawer(false);
}

function markAnswered() {
  const key = getAnswerKey();
  state.answeredKeys.add(key);
  state.todayKeys.add(key);
  localStorage.setItem("answeredKeys", JSON.stringify([...state.answeredKeys]));
  localStorage.setItem(getTodayStorageKey(), JSON.stringify([...state.todayKeys]));
  updateProgress();
}

function renderLessons() {
  elements.lessonList.innerHTML = topicOrder
    .map((topicKey) => {
      const topic = topics[topicKey];
      return `
        <button class="lesson-item ${topicKey === state.topic ? "active" : ""}" data-topic="${topicKey}" type="button">
          <span>${escapeHtml(topic.label)}</span>
          <small>${escapeHtml(topic.keywords)}</small>
        </button>
      `;
    })
    .join("");

  elements.lessonList.querySelectorAll(".lesson-item").forEach((button) => {
    button.addEventListener("click", () => {
      state.topic = button.dataset.topic;
      state.index = 0;
      refreshMedia();
      render();
      closeControlsDrawerIfMobile();
      loadOnlineTopic(state.topic);
    });
  });
}

function render() {
  const topic = topics[state.topic];
  elements.topic.textContent = topic.label;
  elements.title.textContent = modeTitles[state.mode];
  elements.modeTabs.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === state.mode);
  });
  renderLessons();
  updateDrawerSummary();
  syncControlsDrawerAccessibility();

  if (state.mode === "picture") renderPicture();
  if (state.mode === "blank") renderBlank();
  if (state.mode === "sentence") renderSentence();
  updateProgress();
  updateOnlineStatus();
}

function renderVisual() {
  const topic = topics[state.topic];
  const visual = getCurrentVisual();
  const materials = topic.materials
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  const tags = visual.tags
    .map((tag) => `<span>${escapeHtml(tag)}</span>`)
    .join("");
  const mediaLinkText =
    visual.kind === "song"
      ? "打开歌曲视频"
      : visual.kind === "online"
        ? "打开联网资料"
        : visual.kind === "image"
          ? "打开资料来源"
          : "打开视频画面";
  const mediaHintText =
    visual.kind === "online"
      ? "实时查询自 Wikipedia / Wikimedia"
      : visual.kind === "image"
        ? "图片来自外部资料链接"
        : "缩略图来自公开视频链接";
  const mediaActions = visual.videoUrl
    ? `<div class="media-actions">
        <a class="media-link" href="${escapeHtml(visual.videoUrl)}" target="_blank" rel="noopener">${mediaLinkText}</a>
        <span>${mediaHintText}</span>
      </div>`
    : "";
  const mediaTitle = visual.title
    ? `<strong class="media-title">${escapeHtml(visual.title)}</strong>`
    : "";

  return `
    <div class="visual-column">
      <figure class="visual-frame">
        <img src="${escapeHtml(visual.image)}" alt="${escapeHtml(topic.label)}练习图片" style="object-fit: ${escapeHtml(visual.imageFit)}" />
        <figcaption class="visual-caption">
          ${mediaTitle}
          <span>${escapeHtml(visual.caption)}</span>
        </figcaption>
      </figure>
      ${mediaActions}
      ${tags ? `<div class="visual-tags">${tags}</div>` : ""}
      <div class="source-panel">
        <h3>资料包</h3>
        <ul>${materials}</ul>
      </div>
    </div>
  `;
}

function renderMediaContext() {
  const visual = getCurrentVisual();
  const title = visual.shortTitle || visual.title;
  if (!title) return "";
  const titleContent = visual.videoUrl
    ? `<a class="media-context-link" href="${escapeHtml(visual.videoUrl)}" target="_blank" rel="noopener">${escapeHtml(title)}</a>`
    : escapeHtml(title);
  return `<p class="media-context">本题素材：${titleContent}</p>`;
}

function renderPromptDescription() {
  const visual = getCurrentVisual();
  if (!visual.caption) return "";
  return `<p class="prompt-description">${escapeHtml(visual.caption)}</p>`;
}

function renderPicture() {
  const exercise = getCurrentExercise();
  const options = exercise.options
    .map((option, index) =>
      renderWordChip(option.text, index, {
        className: "option-chip",
        source: "picture"
      })
    )
    .join("");

  elements.content.innerHTML = `
    <article class="exercise-card picture-card">
      ${renderVisual()}
      <div class="prompt-card">
        <div class="prompt-intro">
          ${renderMediaContext()}
          <p class="question">${escapeHtml(exercise.question)}</p>
          ${renderPromptDescription()}
        </div>
        <div class="answer-zone picture-answer-zone is-empty" data-word="" role="button" tabindex="0" aria-label="已选答案">
          <span class="slot-placeholder">选择答案</span>
        </div>
        <div class="word-bank option-bank">${options}</div>
        <button class="primary-button" id="check-picture" type="button">检查答案</button>
        <p class="feedback">
          <span>中文提示：${escapeHtml(exercise.cn)}</span>
          <span>记忆点：${escapeHtml(exercise.tip)}</span>
        </p>
      </div>
    </article>
  `;

  const answerZone = elements.content.querySelector(".picture-answer-zone");
  const optionBank = elements.content.querySelector(".option-bank");

  setupSortableWordBank(optionBank);
  setupSingleAnswerDrop(answerZone, setPictureAnswer);
  optionBank.querySelectorAll(".word-chip").forEach((button) => {
    button.addEventListener("click", () => setPictureAnswer(button.dataset.word));
  });
  answerZone.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" || event.key === "Delete") {
      event.preventDefault();
      clearPictureAnswer();
    }
  });
  elements.content.querySelector("#check-picture").addEventListener("click", checkPicture);
}

function renderBlank() {
  const exercise = getCurrentExercise();
  const sentence = exercise.sentence
    .map((part) => renderBlankToken(part))
    .join(" ");
  const bank = exercise.bank
    .map((item, index) =>
      renderWordChip(item.word, index, {
        source: "blank"
      })
    )
    .join("");

  elements.content.innerHTML = `
    <article class="exercise-card blank-card">
      ${renderVisual()}
      <div class="prompt-card">
        <div class="prompt-intro">
          ${renderMediaContext()}
          <p class="question">中文提示：${escapeHtml(exercise.cn)}</p>
          ${renderPromptDescription()}
          <div class="blank-line">${sentence}</div>
        </div>
        <div class="word-bank">${bank}</div>
        <button class="primary-button" id="check-blank" type="button">检查答案</button>
        <p class="feedback">
          <span>选择一个词块放进空格。</span>
          <span>记忆点：${escapeHtml(exercise.tip)}</span>
        </p>
      </div>
    </article>
  `;

  const wordBank = elements.content.querySelector(".word-bank");
  setupSortableWordBank(wordBank);
  elements.content.querySelectorAll(".word-chip").forEach((button) => {
    button.addEventListener("click", () => setBlankAnswer(button.dataset.word));
  });
  elements.content.querySelectorAll(".blank-answer-slot").forEach((slot) => {
    setupSingleAnswerDrop(slot, (word) => setBlankAnswer(word, slot));
    slot.addEventListener("keydown", (event) => {
      if (event.key === "Backspace" || event.key === "Delete") {
        event.preventDefault();
        clearBlankAnswer(slot);
      }
    });
  });
  elements.content.querySelector("#check-blank").addEventListener("click", checkBlank);
}

function renderSentence() {
  const exercise = getCurrentExercise();
  const shuffledWords = shuffle([...exercise.words]);
  const words = shuffledWords
    .map((word, index) =>
      renderWordChip(word, index, {
        source: "sentence",
        tokenId: `sentence-${index}`
      })
    )
    .join("");

  elements.content.innerHTML = `
    <article class="exercise-card sentence-card">
      ${renderVisual()}
      <div class="prompt-card builder-zone">
        <div class="prompt-intro">
          ${renderMediaContext()}
          <p class="question">中文提示：${escapeHtml(exercise.cn)}</p>
          ${renderPromptDescription()}
          <div class="sentence-target">
            <span>点词块组句，拖拽调整顺序。</span>
            <span>${escapeHtml(exercise.pattern)}</span>
          </div>
        </div>
        <div class="word-bank">${words}</div>
        <div class="chosen-words" tabindex="0" aria-label="已选择单词"></div>
        <button class="primary-button" id="check-sentence" type="button">检查造句</button>
        <p class="feedback">
          <span>尽量先自己说出来，再看答案。</span>
          <span>记忆点：${escapeHtml(exercise.tip)}</span>
        </p>
      </div>
    </article>
  `;

  const chosen = [];
  const chosenBox = elements.content.querySelector(".chosen-words");
  const wordBank = elements.content.querySelector(".word-bank");

  const isAlreadyChosen = (word, tokenId) =>
    chosen.some((item) =>
      tokenId
        ? item.tokenId === tokenId
        : normalizeText(item.word) === normalizeText(word)
    );

  const updateWordBankUsage = () => {
    const usedTokenIds = new Set(chosen.map((item) => item.tokenId).filter(Boolean));
    wordBank.querySelectorAll(".word-chip").forEach((button) => {
      const isUsed = usedTokenIds.has(button.dataset.tokenId);
      button.classList.toggle("used", isUsed);
      button.setAttribute("aria-disabled", String(isUsed));
    });
  };

  const syncChosenFromDom = () => {
    chosen.splice(
      0,
      chosen.length,
      ...[...chosenBox.querySelectorAll(".word-chip[data-word]")].map((chip) => ({
        word: chip.dataset.word,
        tokenId: chip.dataset.tokenId || ""
      }))
    );
    updateWordBankUsage();
  };

  const renderChosenWords = () => {
    chosenBox.innerHTML = chosen
      .map((item) =>
        renderAnswerChip(item.word, "sentence-answer-chip", {
          tokenId: item.tokenId
        })
      )
      .join("");
    chosenBox.querySelectorAll(".word-chip").forEach((button, index) => {
      button.addEventListener("click", () => {
        chosen.splice(index, 1);
        renderChosenWords();
        chosenBox.focus();
      });
    });
    setupDraggableChips(chosenBox);
    updateWordBankUsage();
  };

  const addChosenWord = (word, index = chosen.length, tokenId = "") => {
    if (!word || isAlreadyChosen(word, tokenId)) return;
    const nextIndex = Math.max(0, Math.min(index, chosen.length));
    chosen.splice(nextIndex, 0, { word, tokenId });
    renderChosenWords();
    chosenBox.focus();
  };

  setupSortableWordBank(wordBank);
  wordBank.querySelectorAll(".word-chip").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("used")) return;
      addChosenWord(button.dataset.word, chosen.length, button.dataset.tokenId || "");
    });
  });
  chosenBox.addEventListener("dragover", (event) => {
    if (!currentDraggedChip?.word) return;
    event.preventDefault();
    chosenBox.classList.add("is-drop-target");
    if (currentDraggedChip.element && chosenBox.contains(currentDraggedChip.element)) {
      const reference = getDropReference(chosenBox, event.clientX, event.clientY);
      if (reference) {
        chosenBox.insertBefore(currentDraggedChip.element, reference);
      } else {
        chosenBox.append(currentDraggedChip.element);
      }
    }
  });
  chosenBox.addEventListener("dragleave", (event) => {
    if (!chosenBox.contains(event.relatedTarget)) {
      chosenBox.classList.remove("is-drop-target");
    }
  });
  chosenBox.addEventListener("drop", (event) => {
    const payload = getDragPayload(event);
    if (!payload?.word) return;
    event.preventDefault();
    chosenBox.classList.remove("is-drop-target");

    if (currentDraggedChip?.element && chosenBox.contains(currentDraggedChip.element)) {
      syncChosenFromDom();
      renderChosenWords();
      clearCurrentDragState();
      return;
    }

    addChosenWord(
      payload.word,
      getDropIndex(chosenBox, event.clientX, event.clientY),
      payload.tokenId || ""
    );
    clearCurrentDragState();
  });
  chosenBox.addEventListener("word-drop", (event) => {
    if (pointerDraggedChip?.element && chosenBox.contains(pointerDraggedChip.element)) {
      const reference = getDropReference(chosenBox, event.detail.x, event.detail.y);
      if (reference) {
        chosenBox.insertBefore(pointerDraggedChip.element, reference);
      } else {
        chosenBox.append(pointerDraggedChip.element);
      }
      syncChosenFromDom();
      renderChosenWords();
      return;
    }

    addChosenWord(
      event.detail.word,
      getDropIndex(chosenBox, event.detail.x, event.detail.y),
      event.detail.tokenId || ""
    );
  });
  elements.content.querySelector("#check-sentence").addEventListener("click", checkSentence);
}

function setPictureAnswer(word) {
  const answerZone = elements.content.querySelector(".picture-answer-zone");
  if (!answerZone) return;

  answerZone.dataset.word = word;
  answerZone.classList.remove("is-empty");
  answerZone.classList.add("has-answer");
  answerZone.innerHTML = renderAnswerChip(word, "picture-answer-chip");
  const answerChip = answerZone.querySelector(".word-chip");
  answerChip.addEventListener("click", (event) => {
    event.stopPropagation();
    clearPictureAnswer();
  });
  setupSingleAnswerDrop(answerChip, setPictureAnswer);
  setupDraggableChips(answerZone);
  markActiveBankChip(word);
  clearPictureReviewState();
}

function clearPictureAnswer() {
  const answerZone = elements.content.querySelector(".picture-answer-zone");
  if (!answerZone) return;

  answerZone.dataset.word = "";
  answerZone.classList.add("is-empty");
  answerZone.classList.remove("has-answer");
  answerZone.innerHTML = `<span class="slot-placeholder">选择答案</span>`;
  clearActiveBankChips();
  clearPictureReviewState();
}

function clearPictureReviewState(options = {}) {
  const { resetFeedback = true } = options;
  const exercise = getCurrentExercise();
  const feedback = elements.content.querySelector(".picture-card .feedback");
  const checkButton = elements.content.querySelector("#check-picture");

  elements.content.querySelectorAll(".option-chip, .picture-answer-chip").forEach((chip) => {
    chip.classList.remove("correct", "wrong");
    if (chip.classList.contains("option-chip")) {
      chip.disabled = false;
    }
  });

  if (checkButton) {
    checkButton.disabled = false;
    checkButton.textContent = "检查答案";
  }

  if (
    resetFeedback &&
    (feedback?.classList.contains("good") || feedback?.classList.contains("bad"))
  ) {
    feedback.className = "feedback";
    feedback.innerHTML = `
      <span>中文提示：${escapeHtml(exercise.cn)}</span>
      <span>记忆点：${escapeHtml(exercise.tip)}</span>
    `;
  }
}

function setBlankAnswer(word, slot = elements.content.querySelector(".blank-answer-slot")) {
  if (!slot) return;

  slot.dataset.word = word;
  slot.classList.remove("is-empty");
  slot.classList.add("has-answer");
  slot.innerHTML = renderAnswerChip(word, "blank-answer-chip");
  const answerChip = slot.querySelector(".word-chip");
  answerChip.addEventListener("click", (event) => {
    event.stopPropagation();
    clearBlankAnswer(slot);
  });
  setupSingleAnswerDrop(answerChip, (nextWord) => setBlankAnswer(nextWord, slot));
  setupDraggableChips(slot);
  markActiveBankChip(word);
}

function clearBlankAnswer(slot = elements.content.querySelector(".blank-answer-slot")) {
  if (!slot) return;

  slot.dataset.word = "";
  slot.classList.add("is-empty");
  slot.classList.remove("has-answer");
  slot.innerHTML = `<span class="slot-placeholder">拖入答案</span>`;
  clearActiveBankChips();
}

function setFeedback(feedback, kind, lines) {
  feedback.className = `feedback ${kind}`;
  feedback.innerHTML = lines.map((line) => `<span>${escapeHtml(line)}</span>`).join("");
}

function findOption(exercise, text) {
  return exercise.options.find((option) => option.text === text);
}

function findBankItem(exercise, word) {
  return exercise.bank.find((item) => normalizeText(item.word) === normalizeText(word));
}

function getBlankSentenceWithAnswer(exercise, answer) {
  return exercise.sentence
    .map((part) => fillBlankPlaceholder(part, answer || blankPlaceholder))
    .join(" ");
}

function getBlankSentence(exercise) {
  return exercise.sentence
    .map((part) => fillBlankPlaceholder(part, exercise.answer))
    .join(" ");
}

function appendOnlineAnalysis(feedback, payload) {
  const typed = payload.typed?.trim();
  if (!typed) return;

  const panel = document.createElement("span");
  panel.className = "online-analysis loading";
  panel.textContent = "正在联网分析，会用中文说明错因...";
  feedback.append(panel);

  const cacheKey = JSON.stringify(payload);
  const cached = onlineAnalysisCache.get(cacheKey);
  if (cached) {
    renderOnlineAnalysis(panel, cached);
    return;
  }

  runOnlineAnalysis(payload)
    .then((lines) => {
      onlineAnalysisCache.set(cacheKey, lines);
      renderOnlineAnalysis(panel, lines);
    })
    .catch(() => {
      renderOnlineAnalysis(panel, [
        "联网分析暂时不可用：请稍后再试。",
        "本地错因仍然有效，可以先按上面的正确句型复读一遍。"
      ]);
    });
}

function renderOnlineAnalysis(panel, lines) {
  panel.className = "online-analysis";
  panel.innerHTML = `
    ${lines.map((line) => `<span class="${getAnalysisLineClass(line)}">${escapeHtml(line)}</span>`).join("")}
    <span class="analysis-sources">
      来源：
      <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>
      /
      <a href="https://dictionaryapi.dev" target="_blank" rel="noopener">DictionaryAPI</a>
    </span>
  `;
}

function getAnalysisLineClass(line) {
  if (line.endsWith("：")) return "analysis-title";
  if (line.startsWith("重点问题：")) return "analysis-main";
  if (line.startsWith("怎么改：") || line.startsWith("建议分块：")) return "analysis-fix";
  return "";
}

async function runOnlineAnalysis(payload) {
  const lines = [];
  const grammarText = payload.attemptedSentence || payload.typed;
  let grammar = null;
  let grammarError = "";

  try {
    grammar = await checkGrammarOnline(grammarText);
  } catch (error) {
    grammarError = getReadableError(error);
  }

  lines.push(...buildChineseOnlineAnalysis(payload, grammar, grammarError));

  const lookupWord = getLookupCandidates(payload)[0];
  if (lookupWord) {
    const lookup = await lookupWordOnline(lookupWord);
    const dictionaryLine = formatDictionaryLine(lookupWord, lookup);
    if (dictionaryLine) lines.push(dictionaryLine);
  }

  if (payload.correctSentence) {
    lines.push(`跟读建议：${payload.correctSentence}`);
  }

  return lines;
}

function buildChineseOnlineAnalysis(payload, grammar, grammarError) {
  const lines = ["联网分析（中文）："];

  if (payload.type === "sentence") {
    const diff = getSentenceDiff(payload.typed, payload.correctSentence || payload.expected);
    lines.push(describeMainSentenceProblem(diff));
    lines.push(...buildSentenceFixLines(diff, payload.correctSentence || payload.expected));
    if (payload.pattern) lines.push(`本题句型：${payload.pattern}`);
  } else {
    lines.push(describeBlankProblem(payload));
  }

  const matches = grammar?.matches || [];
  if (grammarError) {
    lines.push(`联网语法检查：暂时没有拿到结果，原因是${grammarError}。先按上面的中文错因修改。`);
  } else if (matches.length > 0) {
    const first = matches[0];
    const replacement = first.replacements?.[0]?.value;
    lines.push(
      replacement
        ? `联网语法检查：可能有拼写或语法问题，建议替换为 ${replacement}。`
        : `联网语法检查：可能有拼写或语法问题，建议回到正确句子对照。`
    );
  } else {
    lines.push("联网语法检查：没有发现明显拼写错误；这类词序和语义搭配问题，在线工具不一定能抓到。");
  }

  return lines;
}

function describeBlankProblem(payload) {
  const typed = payload.typed || "空白";
  const expected = payload.expected || "";
  return `重点问题：你填的是 ${typed}，但这个空要填 ${expected}。先看中文提示，再看词性和固定搭配。`;
}

function getSentenceDiff(typed, expected) {
  const expectedWords = tokenizeWords(expected);
  const actualWords = tokenizeWords(typed);
  const expectedNormalized = expectedWords.map(normalizeWord);
  const actualNormalized = actualWords.map(normalizeWord);
  const missing = expectedWords.filter((word) => !actualNormalized.includes(normalizeWord(word)));
  const extra = actualWords.filter((word) => !expectedNormalized.includes(normalizeWord(word)));
  const misplaced = expectedWords.filter((word, expectedIndex) => {
    const actualIndex = actualNormalized.indexOf(normalizeWord(word));
    return actualIndex >= 0 && Math.abs(actualIndex - expectedIndex) > 1;
  });

  return {
    actualWords,
    expectedWords,
    missing: uniqueWords(missing),
    extra: uniqueWords(extra),
    misplaced: uniqueWords(misplaced)
  };
}

function tokenizeWords(value) {
  return String(value || "").match(/[A-Za-z][A-Za-z'-]*/g) || [];
}

function normalizeWord(value) {
  return String(value || "").toLowerCase().replace(/[^a-z'-]/g, "");
}

function uniqueWords(words) {
  const seen = new Set();
  return words.filter((word) => {
    const normalized = normalizeWord(word);
    if (!normalized || seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  });
}

function describeMainSentenceProblem(diff) {
  if (diff.actualWords.length === 0) {
    return "重点问题：还没有输入完整句子，造句题不能只看词块。";
  }
  if (diff.misplaced.length > 0 && diff.missing.length > 0) {
    return "重点问题：词序不自然，而且少了关键词。";
  }
  if (diff.misplaced.length > 0) {
    return "重点问题：单词大体相关，但顺序不符合英语句型。";
  }
  if (diff.missing.length > 0) {
    return "重点问题：句子里少了关键词。";
  }
  if (diff.extra.length > 0) {
    return "重点问题：句子里多了不适合本题语境的词。";
  }
  return "重点问题：单词基本都对，但句型、大小写或标点还要对齐正确答案。";
}

function buildSentenceFixLines(diff, expectedSentence) {
  const lines = [];
  if (diff.missing.length > 0) {
    lines.push(`缺少的词：${formatWordList(diff.missing)}。`);
  }
  if (diff.extra.length > 0) {
    lines.push(`多出来或不合适的词：${formatWordList(diff.extra)}。`);
  }
  if (diff.misplaced.length > 0) {
    lines.push(`词序问题：${buildPositionHint(diff.misplaced[0], diff.expectedWords)}。`);
  }

  const chunks = splitSentenceChunks(expectedSentence);
  if (chunks.length > 1) {
    lines.push(`建议分块：${chunks.join(" / ")}`);
  }
  lines.push(`怎么改：直接按正确顺序写成 ${expectedSentence}`);
  return lines;
}

function formatWordList(words) {
  return uniqueWords(words).join(", ");
}

function buildPositionHint(word, expectedWords) {
  const expectedIndex = expectedWords.findIndex((item) => normalizeWord(item) === normalizeWord(word));
  const previous = expectedWords[expectedIndex - 1];
  const next = expectedWords[expectedIndex + 1];

  if (previous && next) {
    return `${word} 应该放在 ${previous} 和 ${next} 中间`;
  }
  if (previous) {
    return `${word} 应该放在 ${previous} 后面`;
  }
  if (next) {
    return `${word} 应该放在 ${next} 前面`;
  }
  return `${word} 的位置不对`;
}

function splitSentenceChunks(sentence) {
  const text = String(sentence || "").replace(/[.!?。！？]$/g, "");
  if (text.includes(" to ")) {
    const [first, ...rest] = text.split(" to ");
    return [first, `to ${rest.join(" to ")}`];
  }
  if (text.includes(" with ")) {
    const [first, ...rest] = text.split(" with ");
    return [first, `with ${rest.join(" with ")}`];
  }
  return [text];
}

async function checkGrammarOnline(text) {
  const response = await fetch("https://api.languagetool.org/v2/check", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      text,
      language: "en-US"
    })
  });

  if (!response.ok) {
    throw new Error("LanguageTool request failed");
  }

  return response.json();
}

async function lookupWordOnline(word) {
  const response = await fetch(
    `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
  );

  if (!response.ok) return null;

  const data = await response.json();
  const entry = data?.[0];
  const meaning = entry?.meanings?.[0];
  const definition = meaning?.definitions?.[0]?.definition;
  if (!meaning && !definition) return null;

  return {
    partOfSpeech: meaning?.partOfSpeech || "word",
    definition: definition || ""
  };
}

function getLookupCandidates(payload) {
  const expected = payload.correctSentence || payload.expected || "";
  const diff = getSentenceDiff(payload.typed, expected);
  const words = payload.type === "blank"
    ? [payload.expected, payload.typed]
    : [...diff.missing, ...diff.extra, ...diff.misplaced];

  return uniqueWords(words)
    .filter((word) => isMeaningfulLookupWord(normalizeWord(word)))
    .slice(0, 2);
}

function isMeaningfulLookupWord(word) {
  const skipWords = new Set([
    "i",
    "you",
    "he",
    "she",
    "it",
    "we",
    "they",
    "a",
    "an",
    "the",
    "to",
    "of",
    "in",
    "on",
    "at",
    "for",
    "with",
    "my",
    "your",
    "me",
    "is",
    "am",
    "are",
    "was",
    "were",
    "can",
    "do",
    "does",
    "did",
    "this",
    "that"
  ]);
  return word.length > 1 && !skipWords.has(word);
}

function formatDictionaryLine(word, lookup) {
  const glossary = {
    cantonese: "粤语；speak Cantonese 表示说粤语。",
    english: "英语、英文；English pronunciation 表示英语发音。",
    pronunciation: "发音；注意它是名词，动词是 pronounce。",
    rhythm: "节奏；英语节奏可以说 English rhythm。",
    language: "语言；clear and simple language 表示清楚简单的语言。",
    arcade: "游戏厅；at the arcade 表示在游戏厅。",
    round: "回合；win a round 表示赢一回合。",
    combo: "连招；practice combos 表示练连招。",
    console: "游戏主机；on a console 表示在主机上玩。",
    gameplay: "玩法、游戏体验；great gameplay 表示玩法很好。",
    sentences: "句子；simple sentences 表示简单句子。",
    shenzhen: "深圳；live in Shenzhen 表示住在深圳。",
    coffee: "咖啡；drink coffee 表示喝咖啡。",
    metro: "地铁；take the metro 表示坐地铁。",
    bug: "程序错误；fix a bug 表示修复 bug。",
    response: "响应、回复；API response 表示接口响应。"
  };
  const normalized = normalizeWord(word);
  const glossaryText = glossary[normalized];
  if (glossaryText) {
    return `词义补充：${word} 表示“${glossaryText}”`;
  }
  if (!lookup) return "";

  const partOfSpeech = translatePartOfSpeech(lookup.partOfSpeech);
  return `词义补充：${word} 是${partOfSpeech}，具体释义可点 DictionaryAPI 查看。`;
}

function translatePartOfSpeech(value) {
  const map = {
    noun: "名词",
    verb: "动词",
    adjective: "形容词",
    adverb: "副词",
    pronoun: "代词",
    preposition: "介词",
    conjunction: "连词",
    interjection: "感叹词"
  };
  return map[value] || "英文单词";
}

function checkPicture() {
  const exercise = getCurrentExercise();
  const answerZone = elements.content.querySelector(".picture-answer-zone");
  const selected = answerZone?.dataset.word || "";
  const selectedOption = findOption(exercise, selected);
  const correctOption = findOption(exercise, exercise.answer);
  const isCorrect = selected === exercise.answer;
  const feedback = elements.content.querySelector(".feedback");

  clearPictureReviewState({ resetFeedback: false });

  if (!selected) {
    setFeedback(feedback, "bad", [
      "你还没有选择答案。",
      "错误点：先根据图片和中文提示，选择一个最自然的英文表达。",
      `正确答案：${exercise.answer}`,
      `记忆点：${exercise.tip}`
    ]);
    return;
  }

  elements.content.querySelectorAll(".option-chip").forEach((option) => {
    const word = option.dataset.word;
    option.draggable = false;
    if (word === exercise.answer) option.classList.add("correct");
    if (!isCorrect && word === selected) option.classList.add("wrong");
  });
  answerZone?.querySelector(".word-chip")?.classList.add(isCorrect ? "correct" : "wrong");

  if (isCorrect) {
    setFeedback(feedback, "good", [
      `答对了：${exercise.answer}`,
      `为什么对：${correctOption?.explain || "这个表达和图片语境一致。"}`,
      `记忆点：${exercise.tip}`
    ]);
    markAnswered();
  } else {
    setFeedback(feedback, "bad", [
      `你选了：${selected}`,
      `错误点：${selectedOption?.explain || "这个选项不适合当前图片和题目语境。"}`,
      `正确答案：${exercise.answer}`,
      `为什么正确：${correctOption?.explain || "正确选项和当前素材语义匹配。"}`,
      `记忆点：${exercise.tip}`
    ]);
  }

  speak(exercise.answer);
}

function checkBlank() {
  const exercise = getCurrentExercise();
  const slot = elements.content.querySelector(".blank-answer-slot");
  const feedback = elements.content.querySelector(".feedback");
  const typed = (slot?.dataset.word || "").trim();
  const isCorrect = normalizeText(typed) === normalizeText(exercise.answer);
  const selectedBankItem = findBankItem(exercise, typed);
  const correctBankItem = findBankItem(exercise, exercise.answer);

  elements.content.querySelectorAll(".word-chip").forEach((chip) => {
    const word = chip.dataset.word;
    chip.classList.toggle("correct", normalizeText(word) === normalizeText(exercise.answer));
    chip.classList.toggle(
      "wrong",
      !isCorrect && typed && normalizeText(word) === normalizeText(typed)
    );
  });

  if (isCorrect) {
    setFeedback(feedback, "good", [
      `答对了：${exercise.answer}`,
      `完整句子：${getBlankSentence(exercise)}`,
      `为什么对：${correctBankItem?.explain || "这个词块符合当前句子的语义和搭配。"}`,
      `记忆点：${exercise.tip}`
    ]);
    markAnswered();
  } else {
    setFeedback(feedback, "bad", [
      typed ? `你填了：${typed}` : "你还没有填答案。",
      `错误点：${selectedBankItem ? selectedBankItem.explain : "这个词不在当前语境里，先看中文提示和词性。"}`,
      `正确答案：${exercise.answer}`,
      `为什么正确：${correctBankItem?.explain || "正确词块能让句子语义完整。"}`,
      `完整句子：${getBlankSentence(exercise)}`,
      `记忆点：${exercise.tip}`
    ]);
    appendOnlineAnalysis(feedback, {
      type: "blank",
      typed,
      expected: exercise.answer,
      attemptedSentence: getBlankSentenceWithAnswer(exercise, typed),
      correctSentence: getBlankSentence(exercise),
      cn: exercise.cn,
      tip: exercise.tip
    });
  }

  speak(getBlankSentence(exercise));
}

function checkSentence() {
  const exercise = getCurrentExercise();
  const feedback = elements.content.querySelector(".feedback");
  const typed = getSentenceAnswerFromChosen();
  const isCorrect = normalizeText(typed) === normalizeText(exercise.answer);

  if (isCorrect) {
    setFeedback(feedback, "good", [
      `很好：${exercise.answer}`,
      `句型：${exercise.pattern}`,
      `记忆点：${exercise.tip}`
    ]);
    markAnswered();
  } else {
    setFeedback(feedback, "bad", diagnoseSentence(typed, exercise));
    appendOnlineAnalysis(feedback, {
      type: "sentence",
      typed,
      expected: exercise.answer,
      attemptedSentence: typed,
      correctSentence: exercise.answer,
      cn: exercise.cn,
      pattern: exercise.pattern,
      tip: exercise.tip
    });
  }

  speak(exercise.answer);
}

function getSentenceAnswerFromChosen() {
  return [...elements.content.querySelectorAll(".chosen-words .word-chip[data-word]")]
    .map((chip) => chip.dataset.word)
    .join(" ")
    .trim();
}

function diagnoseSentence(typed, exercise) {
  const diff = getSentenceDiff(typed, exercise.answer);
  const lines = [
    typed ? `你的句子：${typed}` : "你的句子：还没有输入。",
    `正确答案：${exercise.answer}`
  ];

  if (!typed) {
    lines.push("错误点：造句题需要先点词块组成完整英文句子。");
  } else {
    lines.push(describeMainSentenceProblem(diff));
    lines.push(...buildSentenceFixLines(diff, exercise.answer));
  }

  lines.push(`句型：${exercise.pattern}`);
  lines.push(`记忆点：${exercise.tip}`);
  return lines;
}

function nextExercise() {
  state.index = (state.index + 1) % getCurrentModeQuestionCount();
  refreshMedia();
  render();
}

function previousExercise() {
  const questionCount = getCurrentModeQuestionCount();
  state.index = (state.index - 1 + questionCount) % questionCount;
  refreshMedia();
  render();
}

function resetExercise() {
  refreshMedia();
  render();
}

function checkCurrentExercise() {
  if (state.mode === "picture") checkPicture();
  if (state.mode === "blank") checkBlank();
  if (state.mode === "sentence") checkSentence();
}

function handleKeyboardShortcut(event) {
  const key = event.key;
  const typingTarget = isTypingTarget(event.target);

  if ((event.metaKey || event.ctrlKey) && key === "Enter") {
    event.preventDefault();
    nextExercise();
    return;
  }

  if (event.altKey && key === "ArrowRight") {
    event.preventDefault();
    nextExercise();
    return;
  }

  if (event.altKey && key === "ArrowLeft") {
    event.preventDefault();
    previousExercise();
    return;
  }

  if (key === "Escape" && isControlsDrawerOpen()) {
    event.preventDefault();
    setControlsDrawer(false, { restoreFocus: true });
    return;
  }

  if (key === "Escape") {
    event.preventDefault();
    resetExercise();
    return;
  }

  if (key === "Enter") {
    event.preventDefault();
    checkCurrentExercise();
    return;
  }

  if (/^[1-9]$/.test(key)) {
    const shouldUseShortcut = !typingTarget || state.mode === "picture" || state.mode === "blank";
    if (shouldUseShortcut && clickShortcut(Number(key))) {
      event.preventDefault();
      return;
    }
  }
}

function clickShortcut(index) {
  const selector = ".word-bank .word-chip:not(:disabled)";
  const target = elements.content.querySelectorAll(selector)[index - 1];
  if (!target) return false;
  if (target.classList.contains("used")) return false;
  target.click();
  return true;
}

function isTypingTarget(target) {
  return Boolean(
    target?.matches?.("input, textarea, [contenteditable='true'], [contenteditable='']")
  );
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  window.speechSynthesis.speak(utterance);
}

function shuffle(items) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [items[index], items[randomIndex]] = [items[randomIndex], items[index]];
  }
  return items;
}

elements.modeTabs.forEach((button) => {
  button.addEventListener("click", () => {
    state.mode = button.dataset.mode;
    state.index = 0;
    refreshMedia();
    render();
    closeControlsDrawerIfMobile();
  });
});

elements.drawerToggle?.addEventListener("click", () => {
  setControlsDrawer(!isControlsDrawerOpen());
});

elements.drawerClose?.addEventListener("click", () => {
  setControlsDrawer(false, { restoreFocus: true });
});

elements.drawerBackdrop?.addEventListener("click", () => {
  setControlsDrawer(false, { restoreFocus: true });
});

function handleControlsViewportChange() {
  if (!mobileControlsQuery.matches) setControlsDrawer(false);
  syncControlsDrawerAccessibility();
}

if (mobileControlsQuery.addEventListener) {
  mobileControlsQuery.addEventListener("change", handleControlsViewportChange);
} else {
  mobileControlsQuery.addListener(handleControlsViewportChange);
}

elements.speak.addEventListener("click", () => {
  const exercise = getCurrentExercise();
  speak(exercise.answer || "");
});

elements.onlineRefresh.addEventListener("click", () => {
  loadOnlineTopic(state.topic, true);
});

elements.next.addEventListener("click", nextExercise);
elements.reset.addEventListener("click", resetExercise);
document.addEventListener("keydown", handleKeyboardShortcut);
document.addEventListener("drop", () => window.setTimeout(clearCurrentDragState, 0), true);
document.addEventListener("mouseup", () => {
  if (currentDraggedChip) window.setTimeout(clearCurrentDragState, 0);
});
document.addEventListener("pointermove", handlePointerChipMove);
document.addEventListener("pointerup", handlePointerChipUp, true);
document.addEventListener("pointercancel", clearPointerDragState, true);
document.addEventListener("click", (event) => {
  if (!suppressNextChipClick) return;
  if (event.target.closest(".word-chip")) {
    event.preventDefault();
    event.stopPropagation();
  }
  suppressNextChipClick = false;
}, true);

render();
loadOnlineTopic(state.topic);
