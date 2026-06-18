# Jason's English Gym

一个为个人英语学习定制的 Vue 3 本地练习网站。打开后直接进入练习：看图选择、填空练习、造句训练、朗读、联网换题、重做本题、下一题都会围绕当前素材生成。

## 技术栈

- Vue 3
- Vite
- TypeScript
- Element Plus
- GitHub Pages

## 使用方式

安装依赖：

```bash
npm install
```

本地开发：

```bash
npm run dev
```

构建静态站点：

```bash
npm run build
```

本地预览构建产物：

```bash
npm run preview
```

## GitHub Pages

项目已配置 `.github/workflows/pages.yml`，推送到 `main` 分支后会自动执行：

1. 安装依赖。
2. 运行 `npm run build`。
3. 上传 `dist` 到 GitHub Pages。

Vite `base` 当前配置为 `/jasons-english-gym/`，对应 GitHub 远端仓库 `mjsong07/jasons-english-gym`。

## 练习内容

当前包含 8 个主题：

- `Vue 工作`：Vue 3、Vite、TypeScript、Git、Node.js、HTML、CSS、Element Plus 等前端工作场景。
- `深圳生活`：深圳地铁、市民中心、平安金融中心、华强北、OCT-LOFT、通勤、咖啡店、雨天等生活场景。
- `潮汕家乡`：揭阳、隆江、潮汕美食、工夫茶、英歌舞、广济桥、潮州、汕头等家乡连接。
- `TVB 童年`：80 后/90 年代翡翠台动画和少量粤语剧，用短句练童年记忆表达。
- `街机游戏`：KOF、Street Fighter、Metal Slug、Daytona USA、Virtua Fighter 等街机记忆。
- `主机游戏`：Game Boy、PlayStation、PS1、PS2、God of War、Mega Man、Mario 等主机和掌机内容。
- `亲子磨耳朵`：Peppa Pig、小鼠波波、迪士尼、海底小纵队、Cocomelon、Bluey、Super Simple Songs 等儿童英语素材。
- `粤语 + 音乐`：张国荣、梅艳芳、张学友、Beyond、陈奕迅、邓丽君、周杰伦、蔡依林、五月天、Soler，以及少量 Michael Jackson 相关内容。

默认从 `街机游戏` 开始，方便先用熟悉的游戏记忆热身。

## 核心功能

- 三种练习模式：看图选择、填空练习、造句训练。
- 打开页面、切换主题、点击 `联网换题` 时，会实时查询 Wikipedia / Wikimedia 题源。
- 每个大分类至少保留 30 条在线素材；网络失败时回落到本地备份。
- 每道题绑定具体素材名、图片、描述和外部资料链接，避免题目和图片不匹配。
- 素材标题可点击，跳转到对应 Wikipedia、视频或资料来源。
- 词块支持点击和拖拽。
- 填空和造句错误会给中文解释，指出具体错误点、正确答案和记忆点。
- 造句答案会结合 LanguageTool / DictionaryAPI 做联网分析；如果工具没有发现明显问题，也会提示可能是语义搭配或句型问题。
- 支持英文朗读和本地进度记录。

## 快捷键

- 数字 `1-9`：选择当前题的选项或词块。
- `Enter`：检查当前题。
- `Esc`：重做本题；如果练习设置抽屉打开，则先关闭抽屉。
- `Ctrl/⌘ + Enter`：下一题。
- `Alt + ←/→`：上一题 / 下一题。

## 项目结构

```text
.
├── index.html
├── vite.config.ts
├── src/
│   ├── App.vue
│   ├── main.ts
│   ├── components/
│   ├── composables/
│   ├── data/
│   ├── services/
│   ├── styles/
│   └── types/
├── public/
└── README.md
```

## 维护提示

- 新增主题时，需要同时补充 `src/data/content.ts` 里的本地题型模板和联网素材池。
- 题目里尽量使用 `{{media.shortTitle}}`，保证题目、图片、描述和资料链接来自同一素材。
- 图片选择逻辑优先使用 Wiki 主图；主图缺失或太弱时，会从页面 File 图片列表挑选 screenshot、cover、poster、logo、character、gameplay 等更贴近主题的图。
- 不要用长段影视台词或歌词；粤语/TVB/音乐内容只使用很短的自拟句或短句做英语转义练习。
