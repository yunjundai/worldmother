/* ============================================
   Mother's Day Adventure - Main Game Logic
   ============================================ */

// ============================================
// Scene Data
// ============================================
const SCENES = [
    {
        id: "intro1",
        bg: { gradient: ["#87CEEB", "#E0F7FA"], particles: "clouds", image: "assets/bg-intro.webp" },
        avatar: "👦",
        avatarImg: "assets/portrait-leo.webp",
        zhText: "母親節快到了！我不知道要送媽媽什麼禮物？",
        enText: "Mother's Day is coming! I don't know what to give my mom?",
        minigame: null
    },
    {
        id: "intro2",
        bg: { gradient: ["#87CEEB", "#E0F7FA"], particles: "clouds", image: "assets/bg-intro.webp" },
        avatar: "🦜",
        avatarImg: "assets/portrait-momo.webp",
        zhText: "別擔心，Leo！我們搭上神奇熱氣球，去看看世界各國怎麼慶祝吧！",
        enText: "Don't worry, Leo! Let's take the magic hot air balloon and see how the world celebrates!",
        minigame: null,
        showStartBtn: true
    },
    {
        id: "japan",
        country: { flag: "🇯🇵", zh: "日本", en: "Japan" },
        bg: { gradient: ["#FCE4EC", "#F8BBD0"], particles: "sakura", image: "assets/bg-japan.webp" },
        avatar: "🦜",
        avatarImg: "assets/portrait-momo.webp",
        zhText: "歡迎來到日本！小朋友會畫媽媽的畫像，並送上紅色的康乃馨。",
        enText: "Welcome to Japan! Children draw their mom's portrait and give red carnations.",
        minigame: {
            type: "rpg_encounter",
            goal: "讀懂文化線索，選出正確行動來淨化感謝之心。",
            target: 3,
            enemy: { name: "櫻花守護靈", en: "Sakura Spirit", emoji: "🌸", hp: 60 },
            rounds: [
                {
                    clue: "日本常用哪一種花向媽媽表達感謝？",
                    enClue: "Which flower is often used to thank moms in Japan?",
                    correct: "送上紅色康乃馨",
                    options: ["送上紅色康乃馨", "準備墨西哥樂隊", "裝飾英國蛋糕", "收集泰國茉莉花"],
                    power: 22,
                    success: "康乃馨之力擊中了守護靈！"
                },
                {
                    clue: "孩子還會親手做什麼表達心意？",
                    enClue: "What handmade gift do children also prepare?",
                    correct: "畫媽媽的畫像",
                    options: ["畫媽媽的畫像", "做通心粉項鍊", "接住菊花", "彈奏吉他"],
                    power: 20,
                    success: "畫像讓守護靈想起感謝的心。"
                },
                {
                    clue: "面對文化守護者，最適合的冒險行動是？",
                    enClue: "Which action best matches this stage?",
                    correct: "用康乃馨完成祝福",
                    options: ["用康乃馨完成祝福", "用杏仁糖球攻擊", "用籃子防禦", "用音符衝刺"],
                    power: 24,
                    success: "日本的感謝徽章被喚醒了！"
                }
            ],
            prompt: "文化守護戰：找回日本的感謝徽章 🌸",
            reward: "🌸",
            timeLimit: 75,
            score: { hit: 24, mistake: -8, combo: 4 },
            quest: "RPG 任務：櫻花神社守護戰",
            xpReward: 45,
            successMessage: "你淨化了日本的櫻花守護靈！",
            learningTakeaway: "日本常用紅色康乃馨向媽媽表達感謝。"
        }
    },
    {
        id: "australia",
        country: { flag: "🇦🇺", zh: "澳洲", en: "Australia" },
        bg: { gradient: ["#FFF9C4", "#FFE082"], particles: "sunshine", image: "assets/bg-australia.webp" },
        avatar: "🦜",
        avatarImg: "assets/portrait-momo.webp",
        zhText: "這裡是澳洲！他們喜歡送菊花，因為英文 Chrysanthemum 的結尾剛好是 Mum（媽媽）哦！",
        enText: "This is Australia! They gift Chrysanthemums because the word ends with 'Mum'!",
        minigame: {
            type: "rpg_encounter",
            goal: "依照字詞線索選擇正確策略，打敗港灣守護者。",
            target: 3,
            enemy: { name: "港灣花語獸", en: "Harbor Mumbeast", emoji: "🌼", hp: 68 },
            rounds: [
                {
                    clue: "澳洲常送 Chrysanthemum，因為字尾聽起來像什麼？",
                    enClue: "The ending of Chrysanthemum sounds like what word?",
                    correct: "Mum",
                    options: ["Mum", "Cake", "Song", "Jasmine"],
                    power: 24,
                    success: "你看穿了 Mum 的字詞魔法！"
                },
                {
                    clue: "這一站最適合召喚哪個禮物？",
                    enClue: "Which gift belongs to this stage?",
                    correct: "菊花捧花",
                    options: ["菊花捧花", "康乃馨畫像", "手作項鍊", "音樂祝福"],
                    power: 22,
                    success: "菊花捧花讓港灣恢復光亮。"
                },
                {
                    clue: "澳洲五月接近哪種季節感？",
                    enClue: "What seasonal feeling fits May in Australia?",
                    correct: "秋天落葉",
                    options: ["秋天落葉", "冬天雪地", "盛夏海灘", "春天櫻花"],
                    power: 26,
                    success: "秋日風暴化成了感謝之力！"
                }
            ],
            prompt: "文化守護戰：破解澳洲的 Mum 魔法 🌼",
            reward: "🌼",
            timeLimit: 80,
            score: { hit: 25, mistake: -8, combo: 5 },
            quest: "RPG 任務：雪梨港花語戰",
            xpReward: 50,
            successMessage: "你打敗了澳洲的港灣花語獸！",
            learningTakeaway: "Chrysanthemum 的字尾聽起來像 Mum，所以澳洲常送菊花。"
        }
    },
    {
        id: "uk",
        country: { flag: "🇬🇧", zh: "英國", en: "United Kingdom" },
        bg: { gradient: ["#BBDEFB", "#90CAF9"], particles: "rain", image: "assets/bg-uk.webp" },
        avatar: "🦜",
        avatarImg: "assets/portrait-momo.webp",
        zhText: "英國的母親節叫「Mothering Sunday」，大家會吃傳統的重油水果蛋糕！",
        enText: "In the UK, people eat a traditional Simnel Cake for Mothering Sunday!",
        minigame: {
            type: "rpg_encounter",
            goal: "用節日知識破除皇家蛋糕守衛的防禦。",
            target: 3,
            enemy: { name: "蛋糕騎士", en: "Simnel Knight", emoji: "🎂", hp: 74 },
            rounds: [
                {
                    clue: "英國的母親節常被稱為什麼？",
                    enClue: "What is Mother's Day often called in the UK?",
                    correct: "Mothering Sunday",
                    options: ["Mothering Sunday", "Mum Festival", "Jasmine Day", "Cake Quest"],
                    power: 26,
                    success: "正確咒語讓蛋糕騎士失去防禦！"
                },
                {
                    clue: "這一站的代表食物是？",
                    enClue: "Which food belongs to this stage?",
                    correct: "Simnel Cake",
                    options: ["Simnel Cake", "Chrysanthemum", "Macaroni Necklace", "Mariachi Feast"],
                    power: 24,
                    success: "Simnel Cake 的香氣化成攻擊。"
                },
                {
                    clue: "裝飾蛋糕時，應該使用哪一種甜甜的裝飾？",
                    enClue: "Which sweet decoration belongs on the cake?",
                    correct: "杏仁糖球",
                    options: ["杏仁糖球", "茉莉花瓣", "紅色康乃馨", "紙花旗"],
                    power: 28,
                    success: "杏仁糖球完成最後一擊！"
                }
            ],
            prompt: "文化守護戰：挑戰英國蛋糕騎士 🎂",
            reward: "🎂",
            timeLimit: 85,
            score: { hit: 27, mistake: -8, combo: 5 },
            quest: "RPG 任務：皇家蛋糕決鬥",
            xpReward: 55,
            successMessage: "你擊退了英國的蛋糕騎士！",
            learningTakeaway: "英國 Mothering Sunday 常會吃傳統 Simnel Cake。"
        }
    },
    {
        id: "france",
        country: { flag: "🇫🇷", zh: "法國", en: "France" },
        bg: { gradient: ["#C8E6C9", "#A5D6A7"], particles: "leaves", image: "assets/bg-france.webp" },
        avatar: "🦜",
        avatarImg: "assets/portrait-momo.webp",
        zhText: "在法國，小朋友特別喜歡親手做禮物，像是「通心粉項鍊」送給媽媽！",
        enText: "In France, kids love making handmade gifts, like 'macaroni necklaces' for moms!",
        minigame: {
            type: "rpg_encounter",
            goal: "選擇手作策略，累積心意能量完成項鍊。",
            target: 3,
            enemy: { name: "工坊謎題師", en: "Craft Riddler", emoji: "📿", hp: 80 },
            rounds: [
                {
                    clue: "法國這一站強調哪種禮物精神？",
                    enClue: "What gift spirit is emphasized in France?",
                    correct: "親手做禮物",
                    options: ["親手做禮物", "請樂隊唱歌", "買最大蛋糕", "只送花束"],
                    power: 28,
                    success: "手作心意打開了工坊之門。"
                },
                {
                    clue: "孩子可以做哪一種項鍊送媽媽？",
                    enClue: "What necklace can kids make?",
                    correct: "通心粉項鍊",
                    options: ["通心粉項鍊", "茉莉花圈", "菊花捧花", "櫻花冠"],
                    power: 26,
                    success: "通心粉串成了勇者的連擊。"
                },
                {
                    clue: "要贏得工坊謎題師，最重要的是？",
                    enClue: "What matters most in this craft quest?",
                    correct: "把心意放進禮物",
                    options: ["把心意放進禮物", "速度越快越好", "只選最貴的材料", "不要告訴媽媽"],
                    power: 30,
                    success: "心意能量完成了最後一段項鍊！"
                }
            ],
            prompt: "文化守護戰：完成法國手作試煉 📿",
            reward: "📿",
            timeLimit: 85,
            score: { hit: 29, mistake: -9, combo: 6 },
            quest: "RPG 任務：巴黎工坊謎題戰",
            xpReward: 60,
            successMessage: "你解開了法國的手作謎題！",
            learningTakeaway: "法國小朋友常親手做禮物，把心意送給媽媽。"
        }
    },
    {
        id: "thailand",
        country: { flag: "🇹🇭", zh: "泰國", en: "Thailand" },
        bg: { gradient: ["#FFF3E0", "#FFCC80"], particles: "sparkle", image: "assets/bg-thailand.webp" },
        avatar: "🦜",
        avatarImg: "assets/portrait-momo.webp",
        zhText: "泰國的母親節在八月。小朋友會送給媽媽「茉莉花」，代表純潔的愛。",
        enText: "Thai Mother's Day is in August. Children give 'Jasmine flowers' representing pure love.",
        minigame: {
            type: "rpg_encounter",
            goal: "守住 HP，回答泰國母親節線索來收集純白能量。",
            target: 3,
            enemy: { name: "茉莉花守衛", en: "Jasmine Guardian", emoji: "💮", hp: 86 },
            rounds: [
                {
                    clue: "泰國的母親節在幾月？",
                    enClue: "Thai Mother's Day is in which month?",
                    correct: "八月",
                    options: ["八月", "五月", "三月", "十二月"],
                    power: 30,
                    success: "你說出月份，茉莉光芒開始綻放。"
                },
                {
                    clue: "泰國孩子常送媽媽哪一種花？",
                    enClue: "Which flower do children often give in Thailand?",
                    correct: "茉莉花",
                    options: ["茉莉花", "菊花", "康乃馨", "玫瑰"],
                    power: 28,
                    success: "茉莉花的純白護盾被你召喚。"
                },
                {
                    clue: "茉莉花在這裡代表什麼？",
                    enClue: "What does jasmine represent here?",
                    correct: "純潔的愛",
                    options: ["純潔的愛", "熱鬧的音樂", "秋天落葉", "皇家儀式"],
                    power: 32,
                    success: "純潔的愛完成最後一擊！"
                }
            ],
            prompt: "文化守護戰：挑戰泰國茉莉守衛 💮",
            reward: "💮",
            timeLimit: 80,
            score: { hit: 31, mistake: -10, combo: 6 },
            quest: "RPG 任務：熱帶茉莉守衛戰",
            xpReward: 55,
            successMessage: "你喚醒了泰國的茉莉花祝福！",
            learningTakeaway: "泰國母親節在八月，茉莉花象徵純潔的愛。"
        }
    },
    {
        id: "mexico",
        country: { flag: "🇲🇽", zh: "墨西哥", en: "Mexico" },
        bg: { gradient: ["#FFECB3", "#FFCA28"], particles: "music", image: "assets/bg-mexico.webp" },
        avatar: "🦜",
        avatarImg: "assets/portrait-momo.webp",
        zhText: "5 月 10 日這天，大家會請樂隊來唱歌給媽媽聽，還要吃豐盛的大餐！",
        enText: "On May 10th, people hire bands to sing for their moms and have a huge feast!",
        minigame: {
            type: "rpg_encounter",
            goal: "完成最終文化戰，選對節日、音樂與盛宴線索。",
            target: 3,
            enemy: { name: "音樂魔王", en: "Mariachi Maestro", emoji: "🎸", hp: 96 },
            rounds: [
                {
                    clue: "墨西哥常在幾月幾日慶祝母親節？",
                    enClue: "When is Mother's Day commonly celebrated in Mexico?",
                    correct: "5 月 10 日",
                    options: ["5 月 10 日", "8 月 12 日", "3 月第 4 週", "12 月 25 日"],
                    power: 34,
                    success: "正確日期敲響了廣場鐘聲！"
                },
                {
                    clue: "人們會請誰來唱歌給媽媽聽？",
                    enClue: "Who may sing for moms?",
                    correct: "樂隊",
                    options: ["樂隊", "蛋糕騎士", "花店老闆", "熱氣球船長"],
                    power: 32,
                    success: "樂隊旋律反擊了音樂魔王。"
                },
                {
                    clue: "音樂祝福後，大家還會準備什麼？",
                    enClue: "What else do families prepare?",
                    correct: "豐盛的大餐",
                    options: ["豐盛的大餐", "手作項鍊", "紅色畫像", "秋天落葉"],
                    power: 36,
                    success: "盛宴之力完成最後的主線任務！"
                }
            ],
            prompt: "主線守護戰：墨西哥音樂魔王 🎸",
            reward: "🎸",
            timeLimit: 90,
            score: { hit: 34, mistake: -12, combo: 7 },
            quest: "RPG 主線：廣場終章決戰",
            xpReward: 65,
            successMessage: "你完成了墨西哥的音樂終章！",
            learningTakeaway: "墨西哥常在 5 月 10 日用音樂和大餐慶祝媽媽。"
        }
    },
    {
        id: "ending1",
        bg: { gradient: ["#FFE0B2", "#FFB74D"], particles: "sparkle", image: "assets/bg-ending.webp" },
        avatar: "👦",
        avatarImg: "assets/portrait-leo.webp",
        zhText: "媽媽，我回來了！我去世界各地找了最棒的禮物給您！",
        enText: "Mom, I'm back! I traveled the world to find the best gifts for you!",
        minigame: null
    },
    {
        id: "ending2",
        bg: { gradient: ["#FFE0B2", "#FFB74D"], particles: "sparkle", image: "assets/bg-ending.webp" },
        avatar: "👩",
        avatarImg: "assets/portrait-mom.webp",
        zhText: "謝謝你，Leo！但你知道嗎？對媽媽來說，最好的禮物就是你的愛。",
        enText: "Thank you, Leo! But for a mom, the best gift is your love.",
        minigame: null
    },
    {
        id: "ending3",
        bg: { gradient: ["#FFE0B2", "#FFB74D"], particles: "sparkle", image: "assets/bg-ending.webp" },
        avatar: "👦",
        avatarImg: "assets/portrait-leo.webp",
        zhText: "媽媽，母親節快樂！我愛您！",
        enText: "Happy Mother's Day, Mom! I love you!",
        minigame: { type: "ending" }
    }
];

const COUNTRY_SCENES = SCENES.filter(s => s.country);
const TOTAL_STOPS = COUNTRY_SCENES.length;
const MAP_OBJECTIVES = {
    japan: { x: 78, y: 32, label: "櫻花神社" },
    australia: { x: 76, y: 62, label: "港灣花語石" },
    uk: { x: 68, y: 42, label: "皇家蛋糕桌" },
    france: { x: 28, y: 42, label: "巴黎手作台" },
    thailand: { x: 72, y: 34, label: "茉莉花祭壇" },
    mexico: { x: 76, y: 46, label: "廣場舞台" }
};

const WORLD_MAP = {
    bg: { gradient: ["#58BDE9", "#FFE2A8"], particles: "sparkle", image: "assets/bg-world-map.png" },
    start: { x: 50, y: 86 },
    home: { x: 50, y: 90, label: "回家送禮", en: "Go Home", emoji: "🏠" },
    nodes: [
        { sceneId: "japan", x: 18, y: 26, label: "日本", en: "Japan", place: "櫻花神社", flag: "🇯🇵", emoji: "🌸" },
        { sceneId: "australia", x: 48, y: 26, label: "澳洲", en: "Australia", place: "港灣花語石", flag: "🇦🇺", emoji: "🌼" },
        { sceneId: "uk", x: 82, y: 25, label: "英國", en: "United Kingdom", place: "皇家蛋糕桌", flag: "🇬🇧", emoji: "🎂" },
        { sceneId: "france", x: 22, y: 72, label: "法國", en: "France", place: "巴黎手作台", flag: "🇫🇷", emoji: "📿" },
        { sceneId: "thailand", x: 55, y: 64, label: "泰國", en: "Thailand", place: "茉莉花祭壇", flag: "🇹🇭", emoji: "💮" },
        { sceneId: "mexico", x: 82, y: 65, label: "墨西哥", en: "Mexico", place: "廣場舞台", flag: "🇲🇽", emoji: "🎸" }
    ]
};

const OPTION_ZH = {
    "Mum": "媽媽（Mum）",
    "Cake": "蛋糕",
    "Song": "歌曲",
    "Jasmine": "茉莉花",
    "Mothering Sunday": "母親主日",
    "Mum Festival": "媽媽節",
    "Jasmine Day": "茉莉花日",
    "Cake Quest": "蛋糕任務",
    "Simnel Cake": "重油水果蛋糕",
    "Chrysanthemum": "菊花",
    "Macaroni Necklace": "通心粉項鍊",
    "Mariachi Feast": "墨西哥樂隊盛宴"
};

const OPTION_EN = {
    "送上紅色康乃馨": "Give a red carnation",
    "準備墨西哥樂隊": "Prepare a Mexican band",
    "裝飾英國蛋糕": "Decorate the British cake",
    "收集泰國茉莉花": "Collect Thai jasmine flowers",
    "畫媽媽的畫像": "Draw Mom's portrait",
    "做通心粉項鍊": "Make a macaroni necklace",
    "接住菊花": "Catch chrysanthemums",
    "彈奏吉他": "Play the guitar",
    "用康乃馨完成祝福": "Complete the blessing with a carnation",
    "用杏仁糖球攻擊": "Attack with marzipan balls",
    "用籃子防禦": "Defend with a basket",
    "用音符衝刺": "Dash with music notes",
    "菊花捧花": "Chrysanthemum bouquet",
    "康乃馨畫像": "Carnation portrait",
    "手作項鍊": "Handmade necklace",
    "音樂祝福": "Musical blessing",
    "秋天落葉": "Autumn leaves",
    "冬天雪地": "Winter snow",
    "盛夏海灘": "Summer beach",
    "春天櫻花": "Spring cherry blossoms",
    "杏仁糖球": "Marzipan balls",
    "茉莉花瓣": "Jasmine petals",
    "紅色康乃馨": "Red carnation",
    "紙花旗": "Paper flower flags",
    "親手做禮物": "Make a handmade gift",
    "請樂隊唱歌": "Invite a band to sing",
    "買最大蛋糕": "Buy the biggest cake",
    "只送花束": "Give only a bouquet",
    "通心粉項鍊": "Macaroni necklace",
    "茉莉花圈": "Jasmine garland",
    "櫻花冠": "Cherry blossom crown",
    "把心意放進禮物": "Put your love into the gift",
    "速度越快越好": "Faster is always better",
    "只選最貴的材料": "Choose only the most expensive materials",
    "不要告訴媽媽": "Don't tell Mom",
    "八月": "August",
    "五月": "May",
    "三月": "March",
    "十二月": "December",
    "茉莉花": "Jasmine flowers",
    "菊花": "Chrysanthemums",
    "康乃馨": "Carnations",
    "玫瑰": "Roses",
    "純潔的愛": "Pure love",
    "熱鬧的音樂": "Lively music",
    "皇家儀式": "Royal ceremony",
    "5 月 10 日": "May tenth",
    "8 月 12 日": "August twelfth",
    "3 月第 4 週": "The fourth week of March",
    "12 月 25 日": "December twenty-fifth",
    "樂隊": "A band",
    "蛋糕騎士": "Cake knight",
    "花店老闆": "Flower shop owner",
    "熱氣球船長": "Hot air balloon captain",
    "豐盛的大餐": "A big feast",
    "紅色畫像": "Red portrait",
    "Mum": "Mum",
    "Cake": "Cake",
    "Song": "Song",
    "Jasmine": "Jasmine",
    "Mothering Sunday": "Mothering Sunday",
    "Mum Festival": "Mum Festival",
    "Jasmine Day": "Jasmine Day",
    "Cake Quest": "Cake Quest",
    "Simnel Cake": "Simnel Cake",
    "Chrysanthemum": "Chrysanthemum",
    "Macaroni Necklace": "Macaroni Necklace",
    "Mariachi Feast": "Mariachi Feast"
};

function getOptionZh(option) {
    return OPTION_ZH[option] || option;
}

function getOptionEn(option) {
    return OPTION_EN[option] || option;
}

// ============================================
// State
// ============================================
let currentSceneIndex = 0;
let inventory = [];
let completedStages = [];
let score = 0;
let totalStars = 0;
let combo = 0;
let player = {
    level: 1,
    xp: 0,
    xpToNext: 100,
    hp: 5,
    maxHp: 5,
    title: "感謝見習生"
};
let activeStage = null;
let stageTimer = null;
let audioEnabled = true;
let audioCtx = null;
let isTyping = false;
let typeAbortController = null;
let activeIntervals = [];
let activeAnimFrames = [];
let activeCleanups = [];
let worldMapActive = false;
let pendingNextAction = null;
let worldHero = { ...WORLD_MAP.start };

// ============================================
// DOM References
// ============================================
const $ = id => document.getElementById(id);
const bgCanvas = $('bg-canvas');
const bgCtx = bgCanvas.getContext('2d');
const progressFill = $('progress-fill');
const progressBalloon = $('progress-balloon');
const progressStops = $('progress-stops');
const countryTitle = $('country-title');
const countryFlag = $('country-flag');
const countryNameZh = $('country-name-zh');
const countryNameEn = $('country-name-en');
const inventoryEl = $('inventory');
const inventoryItems = $('inventory-items');
const gameHud = $('game-hud');
const hudScore = $('hud-score');
const hudLevel = $('hud-level');
const hudHp = $('hud-hp');
const hudXp = $('hud-xp');
const hudCombo = $('hud-combo');
const hudTimer = $('hud-timer');
const audioToggle = $('audio-toggle');
const audioOnIcon = $('audio-on-icon');
const audioOffIcon = $('audio-off-icon');
const minigameContainer = $('minigame-container');
const rewardPopup = $('reward-popup');
const rewardEmoji = $('reward-emoji');
const rewardText = $('reward-text');
const startBtn = $('start-btn');
const restartBtn = $('restart-btn');
const dialogueBox = $('dialogue-box');
const speakerAvatar = $('speaker-avatar');
const dialogueZhEl = $('dialogue-zh');
const dialogueEnEl = $('dialogue-en');
const nextBtn = $('next-btn');
const NEXT_DEFAULT_HTML = nextBtn.innerHTML;
const transitionOverlay = $('transition-overlay');
const confettiCanvas = $('confetti-canvas');
const endingReview = $('ending-review');
const endingItems = $('ending-items');
const endingMessage = $('ending-message');

// ============================================
// Audio System (Web Audio API)
// ============================================
function ensureAudioCtx() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playTone(freq, duration, type = 'sine', volume = 0.15) {
    if (!audioEnabled) return;
    try {
        ensureAudioCtx();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(volume, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) { /* silent fail */ }
}

function sfxPop() {
    playTone(880, 0.12, 'sine', 0.12);
    setTimeout(() => playTone(1200, 0.08, 'sine', 0.08), 40);
}

function sfxClick() {
    playTone(600, 0.06, 'square', 0.06);
}

function sfxChime() {
    playTone(523, 0.2, 'sine', 0.12);
    setTimeout(() => playTone(659, 0.2, 'sine', 0.12), 100);
    setTimeout(() => playTone(784, 0.3, 'sine', 0.12), 200);
    setTimeout(() => playTone(1047, 0.4, 'sine', 0.15), 350);
}

function sfxType() {
    playTone(400 + Math.random() * 200, 0.03, 'square', 0.03);
}

function sfxWrong() {
    playTone(200, 0.15, 'sawtooth', 0.08);
    setTimeout(() => playTone(150, 0.2, 'sawtooth', 0.06), 80);
}

function sfxCombo() {
    playTone(988, 0.08, 'triangle', 0.09);
    setTimeout(() => playTone(1319, 0.1, 'triangle', 0.08), 50);
}

function sfxScore() {
    playTone(740, 0.07, 'sine', 0.07);
}

function sfxReward() {
    const notes = [523, 659, 784, 1047, 1319];
    notes.forEach((n, i) => {
        setTimeout(() => playTone(n, 0.3, 'sine', 0.1), i * 80);
    });
}

function sfxResults() {
    const notes = [392, 523, 659, 784, 1047, 1319];
    notes.forEach((n, i) => {
        setTimeout(() => playTone(n, 0.18, 'sine', 0.09), i * 90);
    });
}

let englishVoice = null;

function getEnglishVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    englishVoice = voices.find(voice => voice.lang === 'en-US') ||
        voices.find(voice => voice.lang && voice.lang.startsWith('en')) ||
        englishVoice ||
        null;
    return englishVoice;
}

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = getEnglishVoice;
}

function stopSpeech() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
}

function speakEnglish(text, interrupt = true) {
    if (!audioEnabled || !text || !('speechSynthesis' in window)) return;
    if (interrupt) {
        window.speechSynthesis.cancel();
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    utterance.pitch = 1.05;
    const voice = getEnglishVoice();
    if (voice) {
        utterance.voice = voice;
    }
    window.speechSynthesis.speak(utterance);
}

audioToggle.addEventListener('click', () => {
    ensureAudioCtx();
    audioEnabled = !audioEnabled;
    if (!audioEnabled) {
        stopSpeech();
    }
    audioOnIcon.classList.toggle('hidden', !audioEnabled);
    audioOffIcon.classList.toggle('hidden', audioEnabled);
});

// ============================================
// Background Particle System
// ============================================
let bgParticles = [];
let bgAnimId = null;

function resizeBgCanvas() {
    const rect = bgCanvas.parentElement.getBoundingClientRect();
    bgCanvas.width = rect.width;
    bgCanvas.height = rect.height;
}

function initBgParticles(type, gradientColors, imageUrl = '') {
    cancelAnimationFrame(bgAnimId);
    bgParticles = [];
    resizeBgCanvas();
    if (imageUrl) {
        bgCanvas.style.backgroundImage = `url("${imageUrl}")`;
    } else {
        bgCanvas.style.backgroundImage = '';
    }

    const W = bgCanvas.width;
    const H = bgCanvas.height;

    if (type === 'sakura') {
        for (let i = 0; i < 30; i++) {
            bgParticles.push({
                x: Math.random() * W, y: Math.random() * H,
                vx: Math.random() * 0.5 + 0.3, vy: Math.random() * 1 + 0.5,
                size: Math.random() * 8 + 6, rot: Math.random() * 360,
                rotSpeed: Math.random() * 2 - 1, opacity: Math.random() * 0.5 + 0.5,
                type: 'petal'
            });
        }
    } else if (type === 'sunshine') {
        for (let i = 0; i < 20; i++) {
            bgParticles.push({
                x: Math.random() * W, y: Math.random() * H,
                vx: 0, vy: -Math.random() * 0.3 - 0.1,
                size: Math.random() * 30 + 10, opacity: Math.random() * 0.15 + 0.05,
                type: 'circle'
            });
        }
    } else if (type === 'rain') {
        for (let i = 0; i < 50; i++) {
            bgParticles.push({
                x: Math.random() * W, y: Math.random() * H,
                vx: -0.5, vy: Math.random() * 4 + 3,
                length: Math.random() * 15 + 8, opacity: Math.random() * 0.3 + 0.1,
                type: 'line'
            });
        }
    } else if (type === 'leaves') {
        for (let i = 0; i < 15; i++) {
            bgParticles.push({
                x: Math.random() * W, y: Math.random() * H,
                vx: Math.random() * 0.4 - 0.2, vy: Math.random() * 0.6 + 0.2,
                size: Math.random() * 10 + 6, rot: Math.random() * 360,
                rotSpeed: Math.random() * 1.5 - 0.75, opacity: Math.random() * 0.5 + 0.3,
                hue: Math.random() * 40 + 80, type: 'leaf'
            });
        }
    } else if (type === 'sparkle') {
        for (let i = 0; i < 25; i++) {
            bgParticles.push({
                x: Math.random() * W, y: Math.random() * H,
                phase: Math.random() * Math.PI * 2,
                speed: Math.random() * 0.02 + 0.01,
                size: Math.random() * 3 + 1, type: 'star'
            });
        }
    } else if (type === 'music') {
        for (let i = 0; i < 12; i++) {
            bgParticles.push({
                x: Math.random() * W, y: H + Math.random() * 40,
                vx: Math.random() * 1 - 0.5, vy: -(Math.random() * 1 + 0.5),
                size: Math.random() * 16 + 12, rot: Math.random() * 30 - 15,
                opacity: Math.random() * 0.4 + 0.2,
                symbol: ['♪', '♫', '♬', '🎵'][Math.floor(Math.random() * 4)],
                type: 'note'
            });
        }
    } else if (type === 'clouds') {
        for (let i = 0; i < 8; i++) {
            bgParticles.push({
                x: Math.random() * W * 1.5 - W * 0.25, y: Math.random() * H * 0.5,
                vx: Math.random() * 0.3 + 0.1, size: Math.random() * 60 + 40,
                opacity: Math.random() * 0.15 + 0.08, type: 'cloud'
            });
        }
    }

    renderBg(gradientColors, !!imageUrl);
}

function renderBg(gradientColors, hasImage = false) {
    const W = bgCanvas.width;
    const H = bgCanvas.height;

    function frame() {
        // Gradient background
        bgCtx.clearRect(0, 0, W, H);
        const grad = bgCtx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, hasImage ? `${gradientColors[0]}44` : gradientColors[0]);
        grad.addColorStop(1, hasImage ? `${gradientColors[1]}33` : gradientColors[1]);
        bgCtx.fillStyle = grad;
        bgCtx.fillRect(0, 0, W, H);
        if (hasImage) {
            bgCtx.fillStyle = 'rgba(0, 0, 0, 0.08)';
            bgCtx.fillRect(0, 0, W, H);
        }

        // Draw particles
        bgParticles.forEach(p => {
            bgCtx.save();
            bgCtx.globalAlpha = p.opacity !== undefined ? p.opacity : 0.5;

            if (p.type === 'petal') {
                p.x += p.vx;
                p.y += p.vy;
                p.rot += p.rotSpeed;
                if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
                if (p.x > W + 10) { p.x = -10; }
                bgCtx.translate(p.x, p.y);
                bgCtx.rotate(p.rot * Math.PI / 180);
                bgCtx.fillStyle = '#FFB7C5';
                bgCtx.beginPath();
                bgCtx.ellipse(0, 0, p.size, p.size * 0.6, 0, 0, Math.PI * 2);
                bgCtx.fill();
                bgCtx.beginPath();
                bgCtx.ellipse(p.size * 0.3, p.size * 0.3, p.size * 0.8, p.size * 0.5, 0.7, 0, Math.PI * 2);
                bgCtx.fill();
            } else if (p.type === 'circle') {
                p.y += p.vy;
                if (p.y < -p.size) { p.y = H + p.size; p.x = Math.random() * W; }
                bgCtx.fillStyle = `rgba(255, 255, 200, ${p.opacity})`;
                bgCtx.beginPath();
                bgCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                bgCtx.fill();
            } else if (p.type === 'line') {
                p.x += p.vx;
                p.y += p.vy;
                if (p.y > H) { p.y = -10; p.x = Math.random() * W; }
                bgCtx.strokeStyle = `rgba(180, 210, 255, ${p.opacity})`;
                bgCtx.lineWidth = 1.5;
                bgCtx.beginPath();
                bgCtx.moveTo(p.x, p.y);
                bgCtx.lineTo(p.x + p.vx * 3, p.y + p.length);
                bgCtx.stroke();
            } else if (p.type === 'leaf') {
                p.x += p.vx + Math.sin(Date.now() * 0.001 + p.rot) * 0.3;
                p.y += p.vy;
                p.rot += p.rotSpeed;
                if (p.y > H + 10) { p.y = -10; p.x = Math.random() * W; }
                bgCtx.translate(p.x, p.y);
                bgCtx.rotate(p.rot * Math.PI / 180);
                bgCtx.fillStyle = `hsla(${p.hue}, 60%, 45%, ${p.opacity})`;
                bgCtx.beginPath();
                bgCtx.ellipse(0, 0, p.size, p.size * 0.4, 0, 0, Math.PI * 2);
                bgCtx.fill();
            } else if (p.type === 'star') {
                p.phase += p.speed;
                const alpha = (Math.sin(p.phase) + 1) * 0.4;
                bgCtx.globalAlpha = alpha;
                bgCtx.fillStyle = '#FFF';
                bgCtx.beginPath();
                const s = p.size;
                bgCtx.arc(p.x, p.y, s, 0, Math.PI * 2);
                bgCtx.fill();
                bgCtx.fillRect(p.x - s * 2, p.y - 0.5, s * 4, 1);
                bgCtx.fillRect(p.x - 0.5, p.y - s * 2, 1, s * 4);
            } else if (p.type === 'note') {
                p.x += p.vx;
                p.y += p.vy;
                if (p.y < -30) { p.y = H + 20; p.x = Math.random() * W; }
                bgCtx.font = `${p.size}px serif`;
                bgCtx.fillStyle = `rgba(255,255,255,${p.opacity})`;
                bgCtx.fillText(p.symbol, p.x, p.y);
            } else if (p.type === 'cloud') {
                p.x += p.vx;
                if (p.x > W + p.size) { p.x = -p.size * 2; }
                bgCtx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
                const r = p.size * 0.4;
                bgCtx.beginPath();
                bgCtx.arc(p.x, p.y, r, 0, Math.PI * 2);
                bgCtx.arc(p.x + r, p.y - r * 0.4, r * 0.8, 0, Math.PI * 2);
                bgCtx.arc(p.x + r * 1.5, p.y, r * 0.7, 0, Math.PI * 2);
                bgCtx.arc(p.x - r * 0.5, p.y + r * 0.1, r * 0.6, 0, Math.PI * 2);
                bgCtx.fill();
            }

            bgCtx.restore();
        });

        bgAnimId = requestAnimationFrame(frame);
    }
    frame();
}

window.addEventListener('resize', () => {
    resizeBgCanvas();
});

// ============================================
// Typewriter Effect
// ============================================
async function typeText(element, text, speed = 50) {
    return new Promise((resolve) => {
        element.textContent = '';
        const cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        element.appendChild(cursor);

        let i = 0;
        speakerAvatar.classList.add('talking');

        const interval = setInterval(() => {
            if (typeAbortController && typeAbortController.aborted) {
                clearInterval(interval);
                element.textContent = text;
                speakerAvatar.classList.remove('talking');
                resolve();
                return;
            }
            if (i < text.length) {
                element.textContent = text.substring(0, i + 1);
                element.appendChild(cursor);
                sfxType();
                i++;
            } else {
                clearInterval(interval);
                cursor.remove();
                speakerAvatar.classList.remove('talking');
                resolve();
            }
        }, speed);
        activeIntervals.push(interval);
    });
}

async function showDialogue(zhText, enText) {
    stopSpeech();
    isTyping = true;
    typeAbortController = { aborted: false };
    await typeText(dialogueZhEl, zhText, 45);
    if (!typeAbortController.aborted) {
        await typeText(dialogueEnEl, enText, 25);
    }
    if (!typeAbortController.aborted) {
        speakEnglish(enText, false);
    }
    isTyping = false;
}

function skipDialogue(zhText, enText) {
    if (typeAbortController) typeAbortController.aborted = true;
    dialogueZhEl.textContent = zhText;
    dialogueEnEl.textContent = enText;
    speakerAvatar.classList.remove('talking');
    speakEnglish(enText);
    isTyping = false;
}

// ============================================
// Progress Bar
// ============================================
function initProgressStops() {
    const labels = ['Start', ...COUNTRY_SCENES.map(s => s.country.flag), '🏠'];
    progressStops.innerHTML = labels.map(l => `<span>${l}</span>`).join('');
}

function updateProgress() {
    const countryIndex = COUNTRY_SCENES.findIndex(s => s.id === SCENES[currentSceneIndex]?.id);
    let progress = 0;
    if (worldMapActive) {
        progress = (completedStages.length / (TOTAL_STOPS + 1)) * 100;
    } else if (countryIndex >= 0) {
        progress = ((countryIndex + 1) / (TOTAL_STOPS + 1)) * 100;
    } else if (SCENES[currentSceneIndex]?.id?.startsWith('ending')) {
        progress = 100;
    }
    progressFill.style.width = progress + '%';
    progressBalloon.style.left = progress + '%';
}

// ============================================
// Inventory
// ============================================
function updateInventory() {
    inventoryItems.innerHTML = inventory.map(item =>
        `<div class="inv-item">${item}</div>`
    ).join('');
}

function updateHud() {
    hudScore.textContent = score;
    hudLevel.textContent = player.level;
    hudHp.textContent = `${player.hp}/${player.maxHp}`;
    hudXp.textContent = `${player.xp}/${player.xpToNext}`;
    hudCombo.textContent = combo;
    hudTimer.textContent = worldMapActive ? 'MAP' : (activeStage?.timeLeft ?? '--');
    gameHud.classList.toggle('hidden', !worldMapActive && currentSceneIndex < 2 && completedStages.length === 0);
    gameHud.classList.toggle('combo-hot', combo >= 3);
    gameHud.classList.toggle('low-hp', player.hp <= 2);
}

function resetGameState() {
    inventory = [];
    completedStages = [];
    score = 0;
    totalStars = 0;
    combo = 0;
    worldMapActive = false;
    pendingNextAction = null;
    worldHero = { ...WORLD_MAP.start };
    player = {
        level: 1,
        xp: 0,
        xpToNext: 100,
        hp: 5,
        maxHp: 5,
        title: "感謝見習生"
    };
    activeStage = null;
    clearStageTimer();
    updateInventory();
    updateHud();
}

function addXp(amount) {
    player.xp += amount;
    while (player.xp >= player.xpToNext) {
        player.xp -= player.xpToNext;
        player.level++;
        player.maxHp++;
        player.hp = player.maxHp;
        player.xpToNext = 100 + (player.level - 1) * 35;
        player.title = player.level >= 4 ? "世界感謝勇者" : player.level >= 3 ? "文化冒險家" : "禮物旅人";
        createFeedback(`Level Up! Lv.${player.level}`, 'level');
        sfxCombo();
    }
    updateHud();
}

function clearStageTimer() {
    if (stageTimer) {
        clearInterval(stageTimer);
        stageTimer = null;
    }
}

// ============================================
// Country Title
// ============================================
function showCountryTitle(country) {
    if (!country) {
        countryTitle.classList.add('hidden');
        countryTitle.classList.remove('show');
        return;
    }
    countryFlag.textContent = country.flag;
    countryNameZh.textContent = country.zh;
    countryNameEn.textContent = country.en;
    countryTitle.classList.remove('hidden');
    // Force reflow to restart animation
    countryTitle.classList.remove('show');
    void countryTitle.offsetWidth;
    countryTitle.classList.add('show');
}

// ============================================
// Scene Transition
// ============================================
function transition(callback) {
    transitionOverlay.classList.remove('hidden', 'fade-out');
    transitionOverlay.classList.add('fade-in');
    setTimeout(() => {
        callback();
        transitionOverlay.classList.remove('fade-in');
        transitionOverlay.classList.add('fade-out');
        setTimeout(() => {
            transitionOverlay.classList.add('hidden');
            transitionOverlay.classList.remove('fade-out');
        }, 350);
    }, 350);
}

// ============================================
// Reward Popup
// ============================================
function showRewardPopup(emoji, text) {
    rewardEmoji.textContent = emoji;
    rewardText.textContent = text;
    rewardPopup.classList.remove('hidden');
    rewardPopup.classList.remove('show');
    void rewardPopup.offsetWidth;
    rewardPopup.classList.add('show');
    sfxReward();
    setTimeout(() => {
        rewardPopup.classList.add('hidden');
        rewardPopup.classList.remove('show');
    }, 1400);
}

// ============================================
// Cleanup
// ============================================
function cleanupScene() {
    stopSpeech();
    activeIntervals.forEach(id => clearInterval(id));
    activeIntervals = [];
    activeAnimFrames.forEach(id => cancelAnimationFrame(id));
    activeAnimFrames = [];
    activeCleanups.forEach(fn => fn());
    activeCleanups = [];
    clearStageTimer();
    activeStage = null;
    minigameContainer.innerHTML = '';
    if (typeAbortController) typeAbortController.aborted = true;
    isTyping = false;
    updateHud();
}

// ============================================
// Minigame Shared Helpers
// ============================================
function createPrompt(text) {
    const el = document.createElement('div');
    el.className = 'mg-prompt';
    const quest = activeStage?.mg?.quest;
    el.innerHTML = quest
        ? `<span class="quest-label">${quest}</span><span>${text}</span>`
        : text;
    minigameContainer.appendChild(el);
    return el;
}

function createProgressRing(target) {
    const wrap = document.createElement('div');
    wrap.className = 'mg-progress';
    wrap.innerHTML = `
        <svg viewBox="0 0 40 40">
            <circle class="mg-progress-bg" cx="20" cy="20" r="18"/>
            <circle class="mg-progress-fill" cx="20" cy="20" r="18"/>
        </svg>
        <div class="mg-progress-text">0/${target}</div>
    `;
    minigameContainer.appendChild(wrap);
    const fillEl = wrap.querySelector('.mg-progress-fill');
    const textEl = wrap.querySelector('.mg-progress-text');
    const circumference = 2 * Math.PI * 18; // ~113
    fillEl.style.strokeDasharray = circumference;
    fillEl.style.strokeDashoffset = circumference;

    return {
        update(count) {
            const offset = circumference - (count / target) * circumference;
            fillEl.style.strokeDashoffset = offset;
            textEl.textContent = `${count}/${target}`;
        }
    };
}

function createFeedback(text, kind = 'good') {
    const el = document.createElement('div');
    el.className = `mg-feedback ${kind}`;
    el.textContent = text;
    minigameContainer.appendChild(el);
    setTimeout(() => el.remove(), 850);
}

function startStage(scene, mg) {
    activeStage = {
        scene,
        mg,
        score: 0,
        mistakes: 0,
        hits: 0,
        startedAt: Date.now(),
        timeLeft: mg.timeLimit || null,
        overtime: false,
        done: false
    };
    combo = 0;
    updateHud();
    if (mg.timeLimit) startStageTimer(mg.timeLimit);
}

function startStageTimer(seconds) {
    clearStageTimer();
    if (!activeStage) return;
    activeStage.timeLeft = seconds;
    updateHud();
    stageTimer = setInterval(() => {
        if (!activeStage || activeStage.done) {
            clearStageTimer();
            return;
        }
        activeStage.timeLeft--;
        if (activeStage.timeLeft <= 0) {
            activeStage.timeLeft = 0;
            activeStage.overtime = true;
            recordMistake('時間到');
            createFeedback('時間到，完成剩下任務仍可過關', 'bad');
            clearStageTimer();
        }
        updateHud();
    }, 1000);
    activeIntervals.push(stageTimer);
}

function addScore(points, reason = '') {
    if (!activeStage || activeStage.done) return;
    activeStage.score = Math.max(0, activeStage.score + points);
    score = Math.max(0, score + points);
    if (points > 0) {
        activeStage.hits++;
        combo++;
        const bonus = combo >= 3 ? (activeStage.mg.score?.combo || 0) : 0;
        if (bonus > 0) {
            activeStage.score += bonus;
            score += bonus;
            createFeedback(`Combo +${bonus}`, 'combo');
            sfxCombo();
        } else {
            sfxScore();
        }
    }
    updateHud();
    if (reason && points !== 0) createFeedback(`${points > 0 ? '+' : ''}${points} ${reason}`, points > 0 ? 'good' : 'bad');
}

function recordMistake(reason = 'Miss') {
    if (!activeStage || activeStage.done) return;
    activeStage.mistakes++;
    player.hp = Math.max(1, player.hp - 1);
    combo = 0;
    const penalty = activeStage.mg.score?.mistake || 0;
    if (penalty) addScore(penalty, reason);
    createFeedback(`HP -1`, 'bad');
    updateHud();
    sfxWrong();
}

function calculateStars(stageResult) {
    if (stageResult.mistakes <= 1 && !stageResult.overtime) return 3;
    if (stageResult.mistakes <= 3) return 2;
    return 1;
}

function completeMinigame(result = {}) {
    if (!activeStage || activeStage.done) return;
    activeStage.done = true;
    clearStageTimer();
    const scene = activeStage.scene;
    const mg = activeStage.mg;
    const stageResult = {
        sceneId: scene.id,
        country: scene.country,
        reward: result.reward || mg.reward,
        score: activeStage.score,
        mistakes: activeStage.mistakes,
        hits: activeStage.hits,
        elapsedSeconds: Math.round((Date.now() - activeStage.startedAt) / 1000),
        overtime: activeStage.overtime,
        learningTakeaway: mg.learningTakeaway,
        successMessage: mg.successMessage,
        levelAfter: player.level
    };
    stageResult.stars = calculateStars(stageResult);
    stageResult.xp = (mg.xpReward || 40) + stageResult.stars * 10;
    completedStages.push(stageResult);
    totalStars += stageResult.stars;
    combo = 0;
    addXp(stageResult.xp);
    sfxChime();
    if (stageResult.reward) {
        inventory.push(stageResult.reward);
        updateInventory();
        showRewardPopup(stageResult.reward, `${'★'.repeat(stageResult.stars)} ${mg.successMessage || 'Collected!'}`);
    }
    pendingNextAction = 'world-map';
    nextBtn.classList.remove('hidden');
    nextBtn.classList.add('pulse');
    nextBtn.innerHTML = '<span>返回大地圖</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>';
    const prompt = minigameContainer.querySelector('.mg-prompt');
    if (prompt) prompt.textContent = `${mg.successMessage || '完成！'} +${stageResult.score} 分 / +${stageResult.xp} XP`;
    updateHud();
}

// ============================================
// World Map
// ============================================
function getSceneIndexById(sceneId) {
    return SCENES.findIndex(scene => scene.id === sceneId);
}

function isWorldNodeComplete(sceneId) {
    return completedStages.some(stage => stage.sceneId === sceneId);
}

function allWorldNodesComplete() {
    return WORLD_MAP.nodes.every(node => isWorldNodeComplete(node.sceneId));
}

function showWorldMap() {
    worldMapActive = true;
    pendingNextAction = null;
    cleanupScene();
    worldMapActive = true;
    currentSceneIndex = 1;

    document.body.classList.remove('ending-active');
    document.body.classList.add('game-playing', 'world-map-active');
    startBtn.classList.add('hidden');
    restartBtn.classList.add('hidden');
    endingReview.classList.add('hidden');
    dialogueBox.classList.remove('hidden-slide');
    nextBtn.classList.add('hidden');
    nextBtn.classList.remove('pulse');
    nextBtn.innerHTML = NEXT_DEFAULT_HTML;
    showCountryTitle(null);

    initBgParticles(WORLD_MAP.bg.particles, WORLD_MAP.bg.gradient, WORLD_MAP.bg.image);
    speakerAvatar.textContent = '';
    speakerAvatar.style.backgroundImage = 'url("assets/portrait-leo.webp")';
    speakerAvatar.classList.add('portrait');

    updateProgress();
    updateHud();
    showDialogue(
        '用左下角的搖桿移動 Leo，靠近地區後按下「進入關卡」。完成六個地區後，回到家把禮物送給媽媽。',
        'Use the joystick to move Leo. Walk to a region, enter the stage, then return home after all six quests.'
    );
    startWorldMapNavigation();
}

function startWorldMapNavigation() {
    const completedCount = WORLD_MAP.nodes.filter(node => isWorldNodeComplete(node.sceneId)).length;
    const nodesHtml = WORLD_MAP.nodes.map(node => {
        const done = isWorldNodeComplete(node.sceneId);
        return `
            <div class="world-region-node ${done ? 'completed' : ''}" data-scene-id="${node.sceneId}" style="left:${node.x}%;top:${node.y}%;">
                <div class="world-node-badge">${done ? '✓' : node.emoji}</div>
                <div class="world-node-label"><strong>${node.flag} ${node.label}</strong><span>${node.place}</span></div>
            </div>
        `;
    }).join('');
    const homeUnlocked = allWorldNodesComplete();

    const map = document.createElement('div');
    map.className = 'world-map-viewport';
    map.innerHTML = `
        <div class="world-map-board" style="background-image:url('${WORLD_MAP.bg.image}')">
            ${nodesHtml}
            <div class="world-home-node ${homeUnlocked ? 'unlocked' : 'locked'}" style="left:${WORLD_MAP.home.x}%;top:${WORLD_MAP.home.y}%;">
                <div class="world-node-badge">${WORLD_MAP.home.emoji}</div>
                <div class="world-node-label"><strong>${WORLD_MAP.home.label}</strong><span>${homeUnlocked ? '旅程完成' : '收集六個禮物'}</span></div>
            </div>
            <div class="world-map-hero">
                <div class="world-hero-portrait"></div>
                <div class="world-hero-shadow"></div>
            </div>
        </div>
        <div class="world-map-panel">
            <strong>世界大地圖</strong>
            <span class="world-map-status">已完成 ${completedCount}/${TOTAL_STOPS} 個地區</span>
            <span class="world-map-hint">推動搖桿探索地區</span>
        </div>
        <button class="world-enter-btn" type="button" disabled>靠近地區</button>
        <div class="world-joystick" aria-label="Move Leo with joystick">
            <div class="world-joystick-ring">
                <div class="world-joystick-stick"></div>
            </div>
        </div>
    `;
    minigameContainer.appendChild(map);

    const board = map.querySelector('.world-map-board');
    const hero = map.querySelector('.world-map-hero');
    const enterBtn = map.querySelector('.world-enter-btn');
    const statusEl = map.querySelector('.world-map-status');
    const hintEl = map.querySelector('.world-map-hint');
    const joystick = map.querySelector('.world-joystick-ring');
    const stick = map.querySelector('.world-joystick-stick');
    const keyDirs = new Set();
    let joy = { x: 0, y: 0 };
    let activeTarget = null;
    let raf = null;
    let mapActive = true;
    let lastFrameTime = null;
    let joystickPointerId = null;
    let resetJoyTimer = null;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function distanceTo(point) {
        return Math.hypot(worldHero.x - point.x, worldHero.y - point.y);
    }

    function getNearestTarget() {
        if (homeUnlocked && distanceTo(WORLD_MAP.home) <= 10) {
            return { type: 'home', ...WORLD_MAP.home };
        }

        const available = WORLD_MAP.nodes
            .filter(node => !isWorldNodeComplete(node.sceneId))
            .map(node => ({ ...node, distance: distanceTo(node) }))
            .sort((a, b) => a.distance - b.distance);

        if (available[0] && available[0].distance <= 10) {
            return { type: 'stage', ...available[0] };
        }
        return null;
    }

    function updateCamera() {
        const viewW = map.clientWidth;
        const viewH = map.clientHeight;
        const boardW = board.offsetWidth;
        const boardH = board.offsetHeight;
        const heroX = (worldHero.x / 100) * boardW;
        const heroY = (worldHero.y / 100) * boardH;
        const minX = Math.min(0, viewW - boardW);
        const minY = Math.min(0, viewH - boardH);
        const tx = clamp(viewW / 2 - heroX, minX, 0);
        const ty = clamp(viewH / 2 - heroY, minY, 0);

        board.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        hero.style.left = `${worldHero.x}%`;
        hero.style.top = `${worldHero.y}%`;
    }

    function updateTargetState() {
        activeTarget = getNearestTarget();
        enterBtn.disabled = !activeTarget;
        map.classList.toggle('near-target', !!activeTarget);

        if (activeTarget?.type === 'stage') {
            enterBtn.textContent = `進入 ${activeTarget.label}`;
            statusEl.textContent = `${activeTarget.flag} ${activeTarget.label}：${activeTarget.place}`;
            hintEl.textContent = '按下按鈕開始守護戰';
        } else if (activeTarget?.type === 'home') {
            enterBtn.textContent = '回家送禮';
            statusEl.textContent = '六個地區完成！';
            hintEl.textContent = '回家送給媽媽最好的禮物';
        } else if (homeUnlocked) {
            enterBtn.textContent = '靠近家';
            statusEl.textContent = `已完成 ${completedCount}/${TOTAL_STOPS} 個地區`;
            hintEl.textContent = '前往家的光圈完成旅程';
        } else {
            enterBtn.textContent = '靠近地區';
            statusEl.textContent = `已完成 ${completedCount}/${TOTAL_STOPS} 個地區`;
            hintEl.textContent = '推動搖桿探索未完成地區';
        }
    }

    function moveWorldHero(timestamp) {
        if (!mapActive) return;
        if (lastFrameTime === null) lastFrameTime = timestamp;
        const delta = Math.max(0.016, (timestamp - lastFrameTime) / 1000);
        lastFrameTime = timestamp;

        let dx = joy.x;
        let dy = joy.y;
        if (keyDirs.has('left')) dx -= 1;
        if (keyDirs.has('right')) dx += 1;
        if (keyDirs.has('up')) dy -= 1;
        if (keyDirs.has('down')) dy += 1;
        const length = Math.hypot(dx, dy);

        if (length > 0.05) {
            const speed = 18;
            worldHero.x += (dx / length) * speed * delta;
            worldHero.y += (dy / length) * speed * delta;
            worldHero.x = clamp(worldHero.x, 5, 95);
            worldHero.y = clamp(worldHero.y, 8, 92);
        }

        updateCamera();
        updateTargetState();
        raf = requestAnimationFrame(moveWorldHero);
    }

    function setJoystickFromEvent(e) {
        const rect = joystick.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const max = rect.width * 0.38;
        const rawX = e.clientX - cx;
        const rawY = e.clientY - cy;
        const len = Math.hypot(rawX, rawY);
        const scale = len > max ? max / len : 1;
        const knobX = rawX * scale;
        const knobY = rawY * scale;
        joy = { x: knobX / max, y: knobY / max };
        stick.style.transform = `translate(-50%, -50%) translate(${knobX}px, ${knobY}px)`;
    }

    function resetJoystick() {
        joy = { x: 0, y: 0 };
        stick.style.transform = 'translate(-50%, -50%)';
    }

    function onJoystickDown(e) {
        e.preventDefault();
        clearTimeout(resetJoyTimer);
        joystickPointerId = e.pointerId;
        joystick.setPointerCapture?.(e.pointerId);
        setJoystickFromEvent(e);
    }

    function onJoystickMove(e) {
        if (!mapActive || joystickPointerId !== e.pointerId) return;
        e.preventDefault();
        setJoystickFromEvent(e);
    }

    function onJoystickUp(e) {
        if (joystickPointerId !== e.pointerId) return;
        joystickPointerId = null;
        joystick.releasePointerCapture?.(e.pointerId);
        clearTimeout(resetJoyTimer);
        resetJoyTimer = setTimeout(resetJoystick, 260);
    }

    function handleKeyDown(e) {
        const dir = {
            ArrowUp: 'up', w: 'up', W: 'up',
            ArrowDown: 'down', s: 'down', S: 'down',
            ArrowLeft: 'left', a: 'left', A: 'left',
            ArrowRight: 'right', d: 'right', D: 'right'
        }[e.key];
        if (!dir || !mapActive) return;
        e.preventDefault();
        keyDirs.add(dir);
    }

    function handleKeyUp(e) {
        const dir = {
            ArrowUp: 'up', w: 'up', W: 'up',
            ArrowDown: 'down', s: 'down', S: 'down',
            ArrowLeft: 'left', a: 'left', A: 'left',
            ArrowRight: 'right', d: 'right', D: 'right'
        }[e.key];
        if (!dir) return;
        keyDirs.delete(dir);
    }

    function enterTarget() {
        if (!activeTarget) return;
        sfxChime();
        if (activeTarget.type === 'home') {
            worldMapActive = false;
            const endingIndex = getSceneIndexById('ending1');
            currentSceneIndex = endingIndex >= 0 ? endingIndex : currentSceneIndex;
            transition(() => renderScene());
            return;
        }

        const nextIndex = getSceneIndexById(activeTarget.sceneId);
        if (nextIndex < 0) return;
        worldMapActive = false;
        currentSceneIndex = nextIndex;
        transition(() => renderScene());
    }

    function cleanupWorldMap() {
        if (!mapActive) return;
        mapActive = false;
        cancelAnimationFrame(raf);
        clearTimeout(resetJoyTimer);
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('keyup', handleKeyUp);
    }

    joystick.addEventListener('pointerdown', onJoystickDown);
    joystick.addEventListener('pointermove', onJoystickMove);
    joystick.addEventListener('pointerup', onJoystickUp);
    joystick.addEventListener('pointercancel', onJoystickUp);
    enterBtn.addEventListener('click', enterTarget);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    activeCleanups.push(cleanupWorldMap);

    updateCamera();
    updateTargetState();
    raf = requestAnimationFrame(moveWorldHero);
}

// ============================================
// Minigame Implementations
// ============================================

// --- Map Exploration ---
function startMapExploration(mg) {
    const sceneId = activeStage?.scene?.id || 'japan';
    const objective = MAP_OBJECTIVES[sceneId] || { x: 78, y: 42, label: "守護者入口" };
    createPrompt(`移動 Leo 到「${objective.label}」，靠近後進入守護戰`);

    const map = document.createElement('div');
    map.className = 'map-explore';
    map.innerHTML = `
        <div class="map-help">
            <strong>探索地圖</strong>
            <span>方向鍵 / WASD / 點地圖移動</span>
        </div>
        <div class="map-objective" style="left:${objective.x}%;top:${objective.y}%;">
            <div class="map-objective-glow"></div>
            <div class="map-objective-emoji">${mg.enemy.emoji}</div>
            <div class="map-objective-label">${objective.label}</div>
        </div>
        <div class="map-hero" style="left:16%;top:74%;">
            <div class="map-hero-portrait"></div>
            <div class="map-hero-shadow"></div>
        </div>
        <button class="map-start-battle" type="button" disabled>靠近目標</button>
        <div class="map-dpad" aria-label="Move Leo">
            <button type="button" data-dir="up">▲</button>
            <button type="button" data-dir="left">◀</button>
            <button type="button" data-dir="down">▼</button>
            <button type="button" data-dir="right">▶</button>
        </div>
    `;
    minigameContainer.appendChild(map);

    const hero = map.querySelector('.map-hero');
    const startBattleBtn = map.querySelector('.map-start-battle');
    const activeDirs = new Set();
    let heroX = 16;
    let heroY = 74;
    let destination = null;
    let nearObjective = false;
    let raf = null;
    let mapActive = true;
    let lastFrameTime = null;

    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    function syncHero() {
        hero.style.left = `${heroX}%`;
        hero.style.top = `${heroY}%`;
        const distance = Math.hypot(heroX - objective.x, heroY - objective.y);
        nearObjective = distance <= 8;
        startBattleBtn.disabled = !nearObjective;
        startBattleBtn.textContent = nearObjective ? "進入守護戰" : "靠近目標";
        map.classList.toggle('near-objective', nearObjective);
    }

    function moveHero(timestamp) {
        if (!mapActive) return;
        if (lastFrameTime === null) lastFrameTime = timestamp;
        const delta = Math.max(0.016, (timestamp - lastFrameTime) / 1000);
        lastFrameTime = timestamp;
        let dx = 0;
        let dy = 0;
        if (activeDirs.has('left')) dx -= 1;
        if (activeDirs.has('right')) dx += 1;
        if (activeDirs.has('up')) dy -= 1;
        if (activeDirs.has('down')) dy += 1;

        if (dx || dy) {
            destination = null;
            const length = Math.hypot(dx, dy) || 1;
            heroX += (dx / length) * 48 * delta;
            heroY += (dy / length) * 48 * delta;
        } else if (destination) {
            const vx = destination.x - heroX;
            const vy = destination.y - heroY;
            const distance = Math.hypot(vx, vy);
            const step = 42 * delta;
            if (distance <= step) {
                heroX = destination.x;
                heroY = destination.y;
                destination = null;
            } else {
                heroX += (vx / distance) * step;
                heroY += (vy / distance) * step;
            }
        }

        heroX = clamp(heroX, 7, 93);
        heroY = clamp(heroY, 16, 86);
        syncHero();
        raf = requestAnimationFrame(moveHero);
    }

    function setDestinationFromEvent(e) {
        if (!mapActive) return;
        if (e.target.closest('.map-dpad') || e.target.closest('.map-start-battle')) return;
        const rect = map.getBoundingClientRect();
        destination = {
            x: clamp(((e.clientX - rect.left) / rect.width) * 100, 7, 93),
            y: clamp(((e.clientY - rect.top) / rect.height) * 100, 16, 86)
        };
    }

    function handleKeyDown(e) {
        const keyMap = {
            ArrowUp: 'up',
            w: 'up',
            W: 'up',
            ArrowDown: 'down',
            s: 'down',
            S: 'down',
            ArrowLeft: 'left',
            a: 'left',
            A: 'left',
            ArrowRight: 'right',
            d: 'right',
            D: 'right'
        };
        const dir = keyMap[e.key];
        if (!dir || !mapActive) return;
        e.preventDefault();
        activeDirs.add(dir);
    }

    function handleKeyUp(e) {
        const keyMap = {
            ArrowUp: 'up',
            w: 'up',
            W: 'up',
            ArrowDown: 'down',
            s: 'down',
            S: 'down',
            ArrowLeft: 'left',
            a: 'left',
            A: 'left',
            ArrowRight: 'right',
            d: 'right',
            D: 'right'
        };
        const dir = keyMap[e.key];
        if (!dir) return;
        activeDirs.delete(dir);
    }

    function cleanupMap() {
        if (!mapActive) return;
        mapActive = false;
        cancelAnimationFrame(raf);
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('keyup', handleKeyUp);
    }

    function enterBattle() {
        if (!nearObjective || !mapActive) return;
        cleanupMap();
        sfxChime();
        minigameContainer.innerHTML = '';
        startRpgEncounter(mg);
    }

    map.addEventListener('pointerdown', setDestinationFromEvent);
    map.querySelectorAll('.map-dpad button').forEach(button => {
        const dir = button.dataset.dir;
        const press = (e) => {
            e.preventDefault();
            destination = null;
            activeDirs.add(dir);
        };
        const release = () => activeDirs.delete(dir);
        button.addEventListener('pointerdown', press);
        button.addEventListener('pointerup', release);
        button.addEventListener('pointercancel', release);
        button.addEventListener('pointerleave', release);
    });
    startBattleBtn.addEventListener('click', enterBattle);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    activeCleanups.push(cleanupMap);

    syncHero();
    raf = requestAnimationFrame(moveHero);
}

// --- RPG Encounter ---
function startRpgEncounter(mg) {
    createPrompt(mg.prompt);
    const ring = createProgressRing(mg.target);
    let roundIndex = 0;
    let enemyHp = mg.enemy.hp;
    const optionOrders = mg.rounds.map(round => {
        const ordered = [...round.options];
        for (let i = ordered.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
        }
        if (ordered[0] === round.correct && ordered.length > 1) {
            const swapIndex = Math.floor(Math.random() * (ordered.length - 1)) + 1;
            [ordered[0], ordered[swapIndex]] = [ordered[swapIndex], ordered[0]];
        }
        return ordered;
    });

    const battle = document.createElement('div');
    battle.className = 'rpg-battle';
    battle.innerHTML = `
        <div class="rpg-enemy-card">
            <div class="rpg-enemy-sprite">${mg.enemy.emoji}</div>
            <div class="rpg-enemy-info">
                <div class="rpg-enemy-name">${mg.enemy.name}</div>
                <div class="rpg-enemy-en">${mg.enemy.en}</div>
                <div class="rpg-hpbar">
                    <div class="rpg-hpfill"></div>
                </div>
                <div class="rpg-hptext">${enemyHp}/${mg.enemy.hp}</div>
            </div>
        </div>
        <div class="rpg-clue-card">
            <div class="rpg-round-label">Round 1 / ${mg.rounds.length}</div>
            <div class="rpg-clue-zh"></div>
            <div class="rpg-clue-en"></div>
        </div>
        <div class="rpg-command-grid"></div>
    `;
    minigameContainer.appendChild(battle);

    const enemySprite = battle.querySelector('.rpg-enemy-sprite');
    const hpFill = battle.querySelector('.rpg-hpfill');
    const hpText = battle.querySelector('.rpg-hptext');
    const roundLabel = battle.querySelector('.rpg-round-label');
    const clueZh = battle.querySelector('.rpg-clue-zh');
    const clueEn = battle.querySelector('.rpg-clue-en');
    const commandGrid = battle.querySelector('.rpg-command-grid');

    function updateEnemyHp() {
        const pct = Math.max(0, enemyHp / mg.enemy.hp) * 100;
        hpFill.style.width = `${pct}%`;
        hpText.textContent = `${Math.max(0, enemyHp)}/${mg.enemy.hp}`;
    }

    function renderRound() {
        const round = mg.rounds[roundIndex];
        roundLabel.textContent = `Round ${roundIndex + 1} / ${mg.rounds.length}`;
        clueZh.textContent = round.clue;
        clueEn.textContent = round.enClue;
        commandGrid.innerHTML = '';
        optionOrders[roundIndex].forEach(option => {
            const card = document.createElement('div');
            card.className = 'rpg-command-card';
            const btn = document.createElement('button');
            btn.className = 'rpg-command';
            btn.type = 'button';
            const zhText = document.createElement('span');
            zhText.className = 'option-zh';
            zhText.textContent = getOptionZh(option);
            const enText = document.createElement('span');
            enText.className = 'option-en';
            enText.textContent = getOptionEn(option);
            btn.append(zhText, enText);
            btn.addEventListener('click', () => chooseAction(btn, option, round));
            const voiceBtn = document.createElement('button');
            voiceBtn.className = 'rpg-option-voice';
            voiceBtn.type = 'button';
            voiceBtn.textContent = 'EN';
            voiceBtn.setAttribute('aria-label', `Read option: ${getOptionEn(option)}`);
            voiceBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                speakEnglish(getOptionEn(option));
            });
            card.append(btn, voiceBtn);
            commandGrid.appendChild(card);
        });
        updateEnemyHp();
        if (!isTyping) {
            speakEnglish(round.enClue);
        }
    }

    function setCommandsDisabled(disabled) {
        commandGrid.querySelectorAll('button').forEach(btn => {
            btn.disabled = disabled;
        });
    }

    function chooseAction(button, option, round) {
        if (activeStage?.done) return;
        setCommandsDisabled(true);
        if (option === round.correct) {
            button.classList.add('correct');
            const damage = round.power;
            enemyHp = Math.max(0, enemyHp - damage);
            ring.update(roundIndex + 1);
            addScore(mg.score.hit + damage, '文化命中');
            createFeedback(`${round.success} -${damage} HP`, 'good');
            enemySprite.classList.remove('hit');
            void enemySprite.offsetWidth;
            enemySprite.classList.add('hit');
            updateEnemyHp();
            setTimeout(() => {
                if (enemyHp <= 0 || roundIndex >= mg.rounds.length - 1) {
                    completeMinigame({ reward: mg.reward });
                    battle.classList.add('cleared');
                    return;
                }
                roundIndex++;
                renderRound();
            }, 850);
        } else {
            button.classList.add('wrong');
            recordMistake('守護者反擊');
            createFeedback('線索不符，守護者反擊！', 'bad');
            battle.classList.remove('shake');
            void battle.offsetWidth;
            battle.classList.add('shake');
            setTimeout(() => {
                button.classList.remove('wrong');
                setCommandsDisabled(false);
            }, 900);
        }
    }

    renderRound();
}

// --- Hidden Object ---
function startHiddenObject(mg) {
    const prompt = createPrompt(mg.prompt);
    const ring = createProgressRing(mg.target);
    let count = 0;
    let hintReady = true;

    // Place targets
    const positions = [];
    const targets = [];
    function getRandomPos() {
        let x, y, attempts = 0;
        do {
            x = Math.random() * 80 + 10;
            y = Math.random() * 70 + 15;
            attempts++;
        } while (attempts < 50 && positions.some(p => Math.abs(p.x - x) < 8 && Math.abs(p.y - y) < 8));
        positions.push({ x, y });
        return { x, y };
    }

    for (let i = 0; i < mg.target; i++) {
        const pos = getRandomPos();
        const el = document.createElement('div');
        el.textContent = mg.targetEmoji;
        el.className = 'hidden-object';
        el.style.left = pos.x + '%';
        el.style.top = pos.y + '%';
        el.addEventListener('click', () => {
            if (el.classList.contains('found')) return;
            sfxPop();
            el.classList.add('found');
            count++;
            ring.update(count);
            addScore(mg.score.hit, '找到');
            if (count >= mg.target) completeMinigame({ reward: mg.reward });
        });
        minigameContainer.appendChild(el);
        targets.push(el);
    }

    // Decoys
    for (let i = 0; i < mg.decoyCount; i++) {
        const pos = getRandomPos();
        const el = document.createElement('div');
        el.textContent = mg.decoys[i % mg.decoys.length];
        el.className = 'decoy-object';
        el.style.left = pos.x + '%';
        el.style.top = pos.y + '%';
        el.addEventListener('click', () => {
            recordMistake('錯點');
            el.classList.remove('wrong');
            void el.offsetWidth;
            el.classList.add('wrong');
            if (hintReady) {
                hintReady = false;
                const nextTarget = targets.find(t => !t.classList.contains('found'));
                if (nextTarget) {
                    nextTarget.classList.add('hint');
                    prompt.textContent = '提示：真正的康乃馨正在發光！';
                    setTimeout(() => {
                        nextTarget.classList.remove('hint');
                        prompt.textContent = mg.prompt;
                        hintReady = true;
                    }, 1600);
                }
            }
        });
        minigameContainer.appendChild(el);
    }
}

// --- Falling Objects ---
function startFallingObjects(mg) {
    createPrompt(mg.prompt);
    const ring = createProgressRing(mg.target);
    let count = 0;

    const catcher = document.createElement('div');
    catcher.id = 'catcher-basket';
    catcher.textContent = mg.catcherEmoji;
    minigameContainer.appendChild(catcher);

    let catcherPct = 50;
    const updateCatcherPos = (e) => {
        const rect = minigameContainer.getBoundingClientRect();
        let clientX = e.clientX;
        if (e.touches && e.touches[0]) clientX = e.touches[0].clientX;
        if (clientX !== undefined) {
            catcherPct = ((clientX - rect.left) / rect.width) * 100;
            catcherPct = Math.max(8, Math.min(92, catcherPct));
            catcher.style.left = catcherPct + '%';
        }
    };
    minigameContainer.addEventListener('mousemove', updateCatcherPos);
    minigameContainer.addEventListener('touchmove', updateCatcherPos, { passive: true });

    const spawnInterval = setInterval(() => {
        if (count >= mg.target) { clearInterval(spawnInterval); return; }
        const el = document.createElement('div');
        el.textContent = mg.emoji;
        el.className = 'falling-obj';
        el.style.left = (Math.random() * 85 + 5) + '%';
        el.style.top = '-40px';
        minigameContainer.appendChild(el);

        let y = -40;
        const speed = 2.5 + Math.random() * 1.5;
        const fallInterval = setInterval(() => {
            y += speed;
            el.style.top = y + 'px';

            // Collision check
            const elRect = el.getBoundingClientRect();
            const cRect = catcher.getBoundingClientRect();
            if (elRect.bottom >= cRect.top && elRect.top <= cRect.bottom &&
                elRect.right >= cRect.left && elRect.left <= cRect.right) {
                sfxPop();
                clearInterval(fallInterval);
                el.classList.add('caught');
                setTimeout(() => el.remove(), 300);
                count++;
                ring.update(count);
                addScore(mg.score.hit, '接住');
                if (count >= mg.target) {
                    clearInterval(spawnInterval);
                    completeMinigame({ reward: mg.reward });
                }
            }

            if (y > minigameContainer.clientHeight + 20) {
                clearInterval(fallInterval);
                el.remove();
                recordMistake('漏接');
            }
        }, 20);
        activeIntervals.push(fallInterval);
    }, 900);
    activeIntervals.push(spawnInterval);
}

// --- Click to Decorate ---
function startClickDecorate(mg) {
    createPrompt(mg.prompt);
    const ring = createProgressRing(mg.target);
    let count = 0;

    // Draw cake with SVG
    const cakeWrap = document.createElement('div');
    cakeWrap.className = 'cake-container';
    cakeWrap.innerHTML = `<svg class="cake-svg" viewBox="0 0 220 180">
        <!-- Bottom layer -->
        <ellipse cx="110" cy="150" rx="100" ry="30" fill="#D4A574"/>
        <rect x="10" y="110" width="200" height="40" fill="#D4A574"/>
        <ellipse cx="110" cy="110" rx="100" ry="30" fill="#E8C39E"/>
        <!-- Top layer -->
        <ellipse cx="110" cy="100" rx="80" ry="24" fill="#C49A6C"/>
        <rect x="30" y="70" width="160" height="30" fill="#C49A6C"/>
        <ellipse cx="110" cy="70" rx="80" ry="24" fill="#D4A574"/>
        <!-- Frosting -->
        <path d="M30,70 Q40,85 50,72 Q60,85 70,72 Q80,85 90,72 Q100,85 110,72 Q120,85 130,72 Q140,85 150,72 Q160,85 170,72 Q180,85 190,70"
              stroke="#FFF8E1" fill="none" stroke-width="6" stroke-linecap="round"/>
    </svg>`;
    minigameContainer.appendChild(cakeWrap);

    const slots = Array.from({ length: mg.target }, (_, i) => {
        const angle = (i / mg.target) * Math.PI * 2 - Math.PI / 2;
        return {
            x: 110 + Math.cos(angle) * 66,
            y: 88 + Math.sin(angle) * 32,
            index: i + 1
        };
    });
    slots.forEach((slot, i) => {
        const marker = document.createElement('div');
        marker.className = `cake-slot ${i === 0 ? 'next' : ''}`;
        marker.textContent = slot.index;
        marker.style.left = (slot.x - 12) + 'px';
        marker.style.top = (slot.y - 12) + 'px';
        cakeWrap.appendChild(marker);
    });

    cakeWrap.addEventListener('click', (e) => {
        if (count >= mg.target) return;
        const markers = cakeWrap.querySelectorAll('.cake-slot');
        const currentSlot = slots[count];
        const rect = cakeWrap.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const distance = Math.hypot(x - currentSlot.x, y - currentSlot.y);
        if (distance > 48) {
            recordMistake('順序');
            createFeedback(`請點 ${currentSlot.index}`, 'bad');
            return;
        }
        sfxPop();
        markers[count].classList.add('filled');
        markers[count].classList.remove('next');

        // Decoration
        const deco = document.createElement('div');
        deco.className = 'decoration-item';
        deco.textContent = mg.decoEmoji;
        deco.style.left = (currentSlot.x - 11) + 'px';
        deco.style.top = (currentSlot.y - 11) + 'px';
        cakeWrap.appendChild(deco);

        // Ripple
        const ripple = document.createElement('div');
        ripple.className = 'click-ripple';
        ripple.style.left = currentSlot.x + 'px';
        ripple.style.top = currentSlot.y + 'px';
        cakeWrap.appendChild(ripple);
        setTimeout(() => ripple.remove(), 500);

        count++;
        ring.update(count);
        addScore(mg.score.hit, '裝飾');
        if (markers[count]) markers[count].classList.add('next');
        if (count >= mg.target) completeMinigame({ reward: mg.reward });
    });
}

// --- Drag & Drop ---
function startDragDrop(mg) {
    createPrompt(mg.prompt);
    const ring = createProgressRing(mg.target);
    let count = 0;

    // Necklace string SVG
    const svgNS = 'http://www.w3.org/2000/svg';
    const necklaceSvg = document.createElementNS(svgNS, 'svg');
    necklaceSvg.setAttribute('viewBox', '0 0 260 120');
    necklaceSvg.id = 'necklace-string';

    // Curved path
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M10,20 Q130,140 250,20');
    path.setAttribute('class', 'necklace-path');
    necklaceSvg.appendChild(path);

    // Slot positions along the curve
    const slotPositions = [];
    for (let i = 0; i < mg.target; i++) {
        const t = (i + 1) / (mg.target + 1);
        const x = 10 + t * 240;
        const y = 20 + Math.sin(t * Math.PI) * 80;
        slotPositions.push({ x, y });

        const slot = document.createElementNS(svgNS, 'rect');
        slot.setAttribute('x', x - 14);
        slot.setAttribute('y', y - 14);
        slot.setAttribute('width', 28);
        slot.setAttribute('height', 28);
        slot.setAttribute('class', 'necklace-slot');
        slot.id = `slot-${i}`;
        necklaceSvg.appendChild(slot);
    }

    const necklaceWrap = document.createElement('div');
    necklaceWrap.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:260px;height:120px;';
    necklaceWrap.appendChild(necklaceSvg);
    minigameContainer.appendChild(necklaceWrap);

    // Create draggable items
    for (let i = 0; i < mg.target; i++) {
        const el = document.createElement('div');
        el.textContent = mg.itemEmoji;
        el.className = 'drag-item';
        // Scatter around edges
        const side = Math.random() > 0.5;
        el.style.left = (side ? Math.random() * 25 + 5 : Math.random() * 25 + 70) + '%';
        el.style.top = (Math.random() * 40 + 15) + '%';
        minigameContainer.appendChild(el);

        let isDragging = false;
        let offsetX = 0, offsetY = 0;

        const onStart = (e) => {
            if (el.classList.contains('placed')) return;
            isDragging = true;
            el.classList.add('dragging');
            const rect = el.getBoundingClientRect();
            const clientX = e.clientX || (e.touches && e.touches[0].clientX);
            const clientY = e.clientY || (e.touches && e.touches[0].clientY);
            offsetX = clientX - rect.left;
            offsetY = clientY - rect.top;
            e.preventDefault();
        };
        const onMove = (e) => {
            if (!isDragging) return;
            const containerRect = minigameContainer.getBoundingClientRect();
            const clientX = e.clientX || (e.touches && e.touches[0].clientX);
            const clientY = e.clientY || (e.touches && e.touches[0].clientY);
            if (clientX !== undefined && clientY !== undefined) {
                el.style.left = (clientX - containerRect.left - offsetX) + 'px';
                el.style.top = (clientY - containerRect.top - offsetY) + 'px';
            }
            e.preventDefault();
        };
        const onEnd = () => {
            if (!isDragging) return;
            isDragging = false;
            el.classList.remove('dragging');

            // Check if near the next empty slot
            const elRect = el.getBoundingClientRect();
            const nRect = necklaceWrap.getBoundingClientRect();
            const containerRect = minigameContainer.getBoundingClientRect();
            const centerX = elRect.left + elRect.width / 2;
            const centerY = elRect.top + elRect.height / 2;
            const nextSlot = necklaceSvg.querySelector(`.necklace-slot:not(.filled)`);

            if (nextSlot) {
                const sx = parseFloat(nextSlot.getAttribute('x')) + 14;
                const sy = parseFloat(nextSlot.getAttribute('y')) + 14;
                const slotScreenX = nRect.left + sx * (nRect.width / 260);
                const slotScreenY = nRect.top + sy * (nRect.height / 120);
                const distance = Math.hypot(centerX - slotScreenX, centerY - slotScreenY);
                if (distance > 58) {
                    recordMistake('放錯');
                    createFeedback('靠近發光格再放開', 'bad');
                    return;
                }
                sfxPop();
                el.classList.add('placed');
                nextSlot.classList.add('filled');
                el.style.left = (slotScreenX - containerRect.left - 18) + 'px';
                el.style.top = (slotScreenY - containerRect.top - 18) + 'px';
                count++;
                ring.update(count);
                addScore(mg.score.hit, '串上');
                if (count >= mg.target) completeMinigame({ reward: mg.reward });
            }
        };

        el.addEventListener('mousedown', onStart);
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onEnd);
        el.addEventListener('touchstart', onStart, { passive: false });
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onEnd);
        activeCleanups.push(() => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onEnd);
            document.removeEventListener('touchmove', onMove);
            document.removeEventListener('touchend', onEnd);
        });
    }
}

// --- Whack-a-Mole ---
function startWhackAMole(mg) {
    createPrompt(mg.prompt);
    const ring = createProgressRing(mg.target);
    let count = 0;

    const spawnInterval = setInterval(() => {
        if (count >= mg.target) { clearInterval(spawnInterval); return; }

        const el = document.createElement('div');
        el.textContent = mg.emoji;
        el.className = 'mole-item';
        el.style.left = (Math.random() * 80 + 10) + '%';
        el.style.top = (Math.random() * 70 + 15) + '%';
        minigameContainer.appendChild(el);

        el.addEventListener('click', () => {
            if (el.classList.contains('tapped')) return;
            sfxPop();
            el.classList.add('tapped');
            count++;
            ring.update(count);
            addScore(mg.score.hit, '點到');
            setTimeout(() => el.remove(), 300);
            if (count >= mg.target) {
                clearInterval(spawnInterval);
                completeMinigame({ reward: mg.reward });
            }
        });

        setTimeout(() => {
            if (el.parentNode && !el.classList.contains('tapped')) {
                recordMistake('消失');
                el.classList.add('fade-out');
                setTimeout(() => el.remove(), 300);
            }
        }, Math.max(650, 1400 - count * 55));
    }, 760);
    activeIntervals.push(spawnInterval);
}

// --- Rhythm Game ---
function startRhythm(mg) {
    createPrompt(mg.prompt);
    const ring = createProgressRing(mg.target);
    let count = 0;

    const lane = document.createElement('div');
    lane.id = 'rhythm-lane';
    const hitZone = document.createElement('div');
    hitZone.id = 'rhythm-hit-zone';
    lane.appendChild(hitZone);
    minigameContainer.appendChild(lane);

    const laneWidth = () => lane.getBoundingClientRect().width;
    let activeNotes = [];

    const spawnInterval = setInterval(() => {
        if (count >= mg.target) { clearInterval(spawnInterval); return; }

        const note = document.createElement('div');
        note.className = 'rhythm-note';
        note.textContent = mg.emoji;
        lane.appendChild(note);

        let posPercent = 0;
        const noteObj = { el: note, posPercent: 0, hit: false };
        activeNotes.push(noteObj);

        const moveInterval = setInterval(() => {
            noteObj.posPercent += 1.25 + count * 0.08;
            note.style.left = noteObj.posPercent + '%';

            if (noteObj.posPercent > 105) {
                clearInterval(moveInterval);
                if (!noteObj.hit) {
                    recordMistake('漏拍');
                    note.classList.add('missed');
                    setTimeout(() => note.remove(), 300);
                }
                activeNotes = activeNotes.filter(n => n !== noteObj);
            }
        }, 25);
        activeIntervals.push(moveInterval);
    }, 1800);
    activeIntervals.push(spawnInterval);

    const onTap = () => {
        // Find the note closest to hit zone (75% - 92%)
        const hittable = activeNotes.filter(n => !n.hit && n.posPercent >= 72 && n.posPercent <= 95);
        if (hittable.length > 0) {
            const best = hittable.reduce((a, b) =>
                Math.abs(a.posPercent - 83) < Math.abs(b.posPercent - 83) ? a : b
            );
            const accuracy = Math.abs(best.posPercent - 83);
            const perfect = accuracy <= 5;
            best.hit = true;
            best.el.classList.add('hit');
            setTimeout(() => best.el.remove(), 300);
            sfxPop();
            hitZone.classList.remove('flash');
            void hitZone.offsetWidth;
            hitZone.classList.add('flash');

            // Feedback
            const fb = document.createElement('div');
            fb.className = 'rhythm-feedback perfect';
            fb.textContent = perfect ? 'Perfect!' : 'Good!';
            lane.appendChild(fb);
            setTimeout(() => fb.remove(), 600);

            count++;
            ring.update(count);
            addScore(perfect ? mg.score.hit : mg.score.good, perfect ? 'Perfect' : 'Good');
            if (count >= mg.target) {
                clearInterval(spawnInterval);
                completeMinigame({ reward: mg.reward });
            }
        } else {
            recordMistake('Miss');
            const fb = document.createElement('div');
            fb.className = 'rhythm-feedback miss';
            fb.textContent = 'Miss';
            lane.appendChild(fb);
            setTimeout(() => fb.remove(), 600);
        }
    };

    lane.addEventListener('click', onTap);
    lane.addEventListener('touchstart', (e) => { e.preventDefault(); onTap(); }, { passive: false });
}

// ============================================
// Ending
// ============================================
function startEnding() {
    document.body.classList.add('ending-active');
    dialogueBox.classList.add('hidden-slide');
    restartBtn.classList.remove('hidden');
    clearStageTimer();
    activeStage = null;
    combo = 0;
    updateHud();
    sfxResults();

    // Show ending review
    endingReview.classList.remove('hidden');
    endingReview.classList.add('show');
    endingItems.innerHTML = '';
    completedStages.forEach((stage, i) => {
        const el = document.createElement('div');
        el.className = 'ending-item score-card';
        el.style.animationDelay = (i * 0.15) + 's';
        el.innerHTML = `
            <div class="score-card-top">
                <span class="score-country">${stage.country.flag} ${stage.country.zh}</span>
                <span class="score-reward">${stage.reward}</span>
            </div>
            <div class="score-stars">${'★'.repeat(stage.stars)}${'☆'.repeat(3 - stage.stars)}</div>
            <div class="score-line">+${stage.score} 分 · +${stage.xp} XP · ${stage.mistakes} 次失誤 · ${stage.elapsedSeconds}s</div>
            <div class="score-takeaway">${stage.learningTakeaway}</div>
        `;
        endingItems.appendChild(el);
    });
    endingMessage.innerHTML = completedStages.length > 0
        ? `<span class="ending-rank">${player.title} Lv.${player.level}</span><br>總分 <strong>${score}</strong> 分，星星 <strong>${totalStars}</strong> / ${TOTAL_STOPS * 3}，HP <strong>${player.hp}</strong> / ${player.maxHp}。<br>最棒的禮物，是你帶回家的愛與感謝。`
        : '感謝一路的旅程！';

    // Start confetti with hearts
    startHeartConfetti();
}

function startHeartConfetti() {
    const canvas = confettiCanvas;
    const ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const pieces = [];
    for (let i = 0; i < 80; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            vx: Math.random() * 3 - 1.5,
            vy: Math.random() * 3 + 1.5,
            size: Math.random() * 10 + 6,
            rot: Math.random() * 360,
            rotSpeed: Math.random() * 4 - 2,
            color: `hsl(${Math.random() * 60 + 330}, 80%, ${Math.random() * 20 + 55}%)`,
            type: Math.random() > 0.4 ? 'heart' : 'petal'
        });
    }

    function drawHeart(ctx, x, y, size) {
        ctx.beginPath();
        const s = size * 0.5;
        ctx.moveTo(x, y + s * 0.4);
        ctx.bezierCurveTo(x, y - s * 0.3, x - s, y - s * 0.3, x - s, y + s * 0.1);
        ctx.bezierCurveTo(x - s, y + s * 0.6, x, y + s, x, y + s * 1.2);
        ctx.bezierCurveTo(x, y + s, x + s, y + s * 0.6, x + s, y + s * 0.1);
        ctx.bezierCurveTo(x + s, y - s * 0.3, x, y - s * 0.3, x, y + s * 0.4);
        ctx.fill();
    }

    function render() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.rotSpeed;
            if (p.y > canvas.height + 20) {
                p.y = -20;
                p.x = Math.random() * canvas.width;
            }

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 0.8;

            if (p.type === 'heart') {
                drawHeart(ctx, 0, 0, p.size);
            } else {
                ctx.beginPath();
                ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        });

        // Stop if ending is hidden (i.e., restarted)
        if (!endingReview.classList.contains('hidden')) {
            requestAnimationFrame(render);
        }
    }
    render();
}

// ============================================
// Main Scene Renderer
// ============================================
function renderScene() {
    const scene = SCENES[currentSceneIndex];
    worldMapActive = false;
    pendingNextAction = null;
    document.body.classList.remove('world-map-active', 'ending-active');
    cleanupScene();

    // Background
    initBgParticles(scene.bg.particles, scene.bg.gradient, scene.bg.image);

    // Avatar & Dialogue
    speakerAvatar.textContent = scene.avatarImg ? '' : scene.avatar;
    speakerAvatar.style.backgroundImage = scene.avatarImg ? `url("${scene.avatarImg}")` : '';
    speakerAvatar.classList.toggle('portrait', !!scene.avatarImg);
    dialogueZhEl.textContent = '';
    dialogueEnEl.textContent = '';

    // Show/hide elements
    startBtn.classList.add('hidden');
    restartBtn.classList.add('hidden');
    endingReview.classList.add('hidden');
    dialogueBox.classList.remove('hidden-slide');
    document.body.classList.toggle('game-playing', !!scene.minigame && scene.minigame.type !== 'ending');
    nextBtn.classList.remove('hidden');
    nextBtn.classList.remove('pulse');
    nextBtn.innerHTML = NEXT_DEFAULT_HTML;

    // Progress
    updateProgress();

    // Country title
    showCountryTitle(scene.country || null);

    // Start typing dialogue
    showDialogue(scene.zhText, scene.enText);

    if (scene.showStartBtn) {
        startBtn.classList.remove('hidden');
        nextBtn.classList.add('hidden');
    }

    if (scene.minigame) {
        nextBtn.classList.add('hidden');
        if (scene.minigame.type === 'ending') {
            // Wait for dialogue to finish, then start ending
            setTimeout(() => startEnding(), 800);
        } else {
            startStage(scene, scene.minigame);
            startMinigame(scene.minigame);
        }
    }
}

function startMinigame(mg) {
    switch (mg.type) {
        case 'rpg_encounter': startRpgEncounter(mg); break;
        case 'hidden_object': startHiddenObject(mg); break;
        case 'falling_objects': startFallingObjects(mg); break;
        case 'click_decorate': startClickDecorate(mg); break;
        case 'drag_drop': startDragDrop(mg); break;
        case 'whack_a_mole': startWhackAMole(mg); break;
        case 'rhythm': startRhythm(mg); break;
    }
}

// ============================================
// Navigation
// ============================================
function goNext() {
    const scene = SCENES[currentSceneIndex];
    if (isTyping) {
        skipDialogue(scene.zhText, scene.enText);
        return;
    }
    if (pendingNextAction === 'world-map') {
        pendingNextAction = null;
        nextBtn.innerHTML = NEXT_DEFAULT_HTML;
        sfxClick();
        transition(() => showWorldMap());
        return;
    }
    if (currentSceneIndex < SCENES.length - 1) {
        sfxClick();
        currentSceneIndex++;
        transition(() => renderScene());
    }
}

nextBtn.addEventListener('click', goNext);

startBtn.addEventListener('click', () => {
    ensureAudioCtx();
    sfxChime();
    startBtn.classList.add('hidden');
    transition(() => showWorldMap());
});

restartBtn.addEventListener('click', () => {
    sfxChime();
    currentSceneIndex = 0;
    resetGameState();
    document.body.classList.remove('ending-active');
    // Clear confetti
    const ctx = confettiCanvas.getContext('2d');
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    endingReview.classList.add('hidden');
    transition(() => renderScene());
});

// ============================================
// Init
// ============================================
initProgressStops();
updateHud();
renderScene();
