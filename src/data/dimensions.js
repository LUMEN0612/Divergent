/**
 * TRTI 同人女八维 (The Eight Functions of Fandom)
 * 恶搞 MBTI 认知功能，映射到同人女行为模式
 */

export const DIMENSIONS = {
  Ne: {
    key: 'Ne',
    name: '拉郎直觉',
    en: 'Crack Intuition',
    emoji: '🔮',
    desc: '跨越作品、时空、物种的发散联想。你的大脑自动将伏地魔和林黛玉连线，并认为他们天生一对。',
    color: '#ff1493', // hotpink
    parodyOf: 'Ne · 外倾直觉',
  },
  Ni: {
    key: 'Ni',
    name: '原著教旨',
    en: 'Canon Dogma',
    emoji: '📜',
    desc: '洞悉原作深层的"唯一真理"。坚信作者已死但原著精神不朽，一切解读必须围绕那束不可动摇的核心。',
    color: '#00ffff', // cyber
    parodyOf: 'Ni · 内倾直觉',
  },
  Se: {
    key: 'Se',
    name: '嗑颜体验',
    en: 'Visual Feast',
    emoji: '👁️',
    desc: '活在当下的感官刺激。追番先看脸，截图为腰线，胸肌大腿和指尖特写是你最原始的粮食。',
    color: '#ff6347', // tomato
    parodyOf: 'Se · 外倾感觉',
  },
  Si: {
    key: 'Si',
    name: '考据囤积',
    en: 'Lore Hoarding',
    emoji: '📚',
    desc: '对细节的忠诚与记忆。整理角色从登场到最新话的全部服装变迁，把某年某月的一句台词奉为圭臬。',
    color: '#b7410e', // rust
    parodyOf: 'Si · 内倾感觉',
  },
  Te: {
    key: 'Te',
    name: '产粮管理',
    en: 'Prod. Management',
    emoji: '⚡',
    desc: '高效组织同人产出。打榜、策划24h活动、制定产粮KPI、统筹合志印刷，用Excel统治世界。',
    color: '#39ff14', // acid
    parodyOf: 'Te · 外倾思考',
  },
  Ti: {
    key: 'Ti',
    name: '逻辑盘梗',
    en: 'Logic Dissection',
    emoji: '🧠',
    desc: '解构世界观的内部自洽。为"魔法世界为何不用手机"写出万字论文，建立完美的能量守恒模型。',
    color: '#9b59b6', // purple
    parodyOf: 'Ti · 内倾思考',
  },
  Fe: {
    key: 'Fe',
    name: '圈子共鸣',
    en: 'Fandom Harmony',
    emoji: '🦋',
    desc: '追求社群情感联结。积极参与群内哭泣、复读、跟风嗑CP，你的情绪与热圈热搜榜同频共振。',
    color: '#4a7c3f', // mold
    parodyOf: 'Fe · 外倾情感',
  },
  Fi: {
    key: 'Fi',
    name: '纯爱审判',
    en: 'Pure Value Judgement',
    emoji: '💔',
    desc: '个人情感的神圣投射。对CP有坚不可摧的洁癖，认为必须是"一生一世一双人"，拆逆者虽远必诛。',
    color: '#e74c3c', // red
    parodyOf: 'Fi · 内倾情感',
  },
}

export const DIMENSION_ORDER = ['Ne', 'Ni', 'Se', 'Si', 'Te', 'Ti', 'Fe', 'Fi']
