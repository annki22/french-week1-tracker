"use strict";

const PLAN = [
  {
    "title": "启动与破冰",
    "short": "启动与破冰",
    "subtitle": "备好学习工具，跟学 Clara 语音第 1 集，开口说出第一句法语。",
    "tasks": [
      {
        "id": "d1t1",
        "title": "搭好法语学习环境",
        "category": "工具",
        "minutes": 5,
        "detail": "在 B 站关注并收藏 UP 主「Clara_法语了解一下」的《【你好!法语A1】法语语音入门（共 5 集）》合集；准备好「法语助手」和多邻国（选 English → French 路径），订阅 Coffee Break French 播客。"
      },
      {
        "id": "d1t2",
        "title": "跟读第一段法语问候",
        "category": "听力与跟读",
        "minutes": 15,
        "detail": "听完 Coffee Break French S1E01，跟读问候语 Bonjour !、问句 Ça va ? 和回答 Très bien, merci."
      },
      {
        "id": "d1t3",
        "title": "跟学 Clara 语音入门【第 01 集】",
        "category": "语音",
        "minutes": 15,
        "detail": "观看 B 站「Clara_法语了解一下」《法语语音入门 01》，掌握法语 26 个字母表、基本发音概念与语音阶段整体框架，认识带符号的字母 é、è、ê、ç、à。"
      },
      {
        "id": "d1t4",
        "title": "用场景问答巩固问候语",
        "category": "AI 复盘",
        "minutes": 5,
        "detail": "把今天学到的 4–5 个问候表达发给 AI，做 3 句场景问答小测验，并收藏进法语助手生词本。"
      }
    ],
    "prompt": "我是法语零基础（英语流利），今天跟学了 Clara_法语了解一下《法语语音入门 01》的字母与发音总览，还学了 Bonjour !、Salut !、Ça va ?、Très bien, merci. 和 Et vous ? 请对比英语逻辑帮我梳理它们的使用场合区别，然后出 3 道法国日常打招呼情景小测验，先别给答案。"
  },
  {
    "title": "元音与辅音基础（一）",
    "short": "元音辅音一",
    "subtitle": "跟学 Clara 语音第 2 集，拿下首批元辅音、数字 0–10 与星期读法。",
    "tasks": [
      {
        "id": "d2t1",
        "title": "跟学 Clara 语音入门【第 02 集】",
        "category": "语音",
        "minutes": 20,
        "detail": "观看「Clara_法语了解一下」《法语语音入门 02》，学习 6 个元音与 10 个辅音的发音方法和读音规则（重点对比 u 与 ou），顺手跟读拓展内容：数字 0–10 与一周七天。"
      },
      {
        "id": "d2t2",
        "title": "把名词和冠词一起记",
        "category": "碎片练习",
        "minutes": 10,
        "detail": "多邻国（英语学法语）完成 1–2 个 Unit 1 小节；顺手在法语助手查 2 个新名词的阴阳性（n.m. / n.f.），连冠词一起读。"
      },
      {
        "id": "d2t3",
        "title": "连贯说出一段问候",
        "category": "开口",
        "minutes": 5,
        "detail": "对着镜子或手机录音，连贯说出打招呼 + 问好 + 道谢（Bonjour, ça va ? Ça va bien, merci, et vous ?），并尝试用法语报出今天是星期几。"
      }
    ],
    "prompt": "我今天跟学了 Clara_法语了解一下《法语语音入门 02》（前 6 个元音、10 个辅音、数字 0–10 和一周七天）。请用英语母语者能秒懂的方式总结 u/ou 的发音诀窍，并给我 5 组容易读混的常见词对比（标注词义和阴阳性）。"
  },
  {
    "title": "自我介绍与元辅音（二）",
    "short": "元音辅音二",
    "subtitle": "跟学 Clara 语音第 3 集，学会介绍名字，顺带拿下月份与四季。",
    "tasks": [
      {
        "id": "d3t1",
        "title": "听懂并说出名字",
        "category": "听力与跟读",
        "minutes": 15,
        "detail": "听 Coffee Break French S1E02（介绍姓名与询问对方名字：Je m'appelle..., Comment vous appelez-vous ?），暂停跟读。"
      },
      {
        "id": "d3t2",
        "title": "跟学 Clara 语音入门【第 03 集】",
        "category": "语音",
        "minutes": 20,
        "detail": "观看「Clara_法语了解一下」《法语语音入门 03》，掌握 5 个元音与 7 个辅音的发音及读音规则，留意清浊辅音与词尾辅音通常不发音的规律，并跟读 12 个月份和一年四季。"
      },
      {
        "id": "d3t3",
        "title": "用五句短句介绍自己",
        "category": "AI 复盘",
        "minutes": 5,
        "detail": "让 AI 对比英语解释 Je m'appelle 的字面结构，并出 5 句“初次见面自我介绍”英翻法小测验。"
      }
    ],
    "prompt": "我今天跟学了 Clara_法语了解一下《法语语音入门 03》（5 个元音、7 个辅音、12 个月份与四季）和自我介绍句型。请对比英语解释 Je m'appelle 和 Comment vous appelez-vous ? 的字面结构，再给我出 5 道初次见面的英翻法短句练习（A1 难度），先不给答案。"
  },
  {
    "title": "鼻腔元音与半元音",
    "short": "鼻腔半元音",
    "subtitle": "跟学 Clara 语音第 4 集，攻克鼻腔元音与半元音，拓展动物与数字 11–20。",
    "tasks": [
      {
        "id": "d4t1",
        "title": "跟学 Clara 语音入门【第 04 集】",
        "category": "语音",
        "minutes": 20,
        "detail": "观看「Clara_法语了解一下」《法语语音入门 04》，学习 4 个鼻腔元音与 3 个半元音的发音及读音规则（初期不死磕小舌音 r），并跟读拓展词汇：常见动物名称与数字 11–20。"
      },
      {
        "id": "d4t2",
        "title": "收藏六个旅行名词",
        "category": "词汇",
        "minutes": 10,
        "detail": "在法语助手查并收藏 6 个高频旅行名词（le café, le croissant, la table, l'eau, le billet, la gare），一律带冠词跟读。"
      },
      {
        "id": "d4t3",
        "title": "先试读，再听真人发音",
        "category": "拼读自测",
        "minutes": 5,
        "detail": "先用前四天学的拼读规则自己读出这 6 个词，再点法语助手真人发音逐个核对。"
      }
    ],
    "prompt": "我今天跟学了 Clara_法语了解一下《法语语音入门 04》（4 个鼻腔元音、3 个半元音、动物和数字 11–20），还记了 6 个带冠词的高频词（le café, le croissant, la table, l'eau, le billet, la gare）。请用这些词编 4 句巴黎咖啡馆或火车站的极简 A1 例句，并告诉我为什么 l'eau 要省音。"
  },
  {
    "title": "语音收官与国籍住处",
    "short": "语音收官",
    "subtitle": "跟学 Clara 语音第 5 集完成拼读闭环，结合个人经历造句。",
    "tasks": [
      {
        "id": "d5t1",
        "title": "说出国籍与居住地",
        "category": "听力与跟读",
        "minutes": 15,
        "detail": "听 Coffee Break French S1E03（表达国籍与居住地：Je viens de..., J'habite à...），结合自己背景改写 2 句真实自我介绍。"
      },
      {
        "id": "d5t2",
        "title": "跟学 Clara 语音入门【第 05 集】",
        "category": "语音",
        "minutes": 20,
        "detail": "观看「Clara_法语了解一下」《法语语音入门 05》，攻克字母 x 特殊读音与辅音群拼读规则，完成 15 个元音总复习，并用数字 0–20 做法国电话号码实战拼读。"
      },
      {
        "id": "d5t3",
        "title": "核对两句真实自我介绍",
        "category": "AI 核对",
        "minutes": 5,
        "detail": "把改写的 2 句个人背景法语发给 AI 纠错，并问清国家/城市前介词（en / au / à）的极简规律。"
      }
    ],
    "prompt": "我今天看完了 Clara_法语了解一下《法语语音入门 05》完成了全部语音拼读入门，并用今天学的句型写了两句自我介绍（附上我的句子）。请帮我检查语法和用词是否地道，并对比英语简单总结国家/城市前介词 à / en / au 的基本用法。"
  },
  {
    "title": "A1 衔接与首次 AI 对话",
    "short": "A1衔接对话",
    "subtitle": "复盘五集语音易混音，开启 Clara《你好！法语 A1》上册第 1 课。",
    "tasks": [
      {
        "id": "d6t1",
        "title": "试学 Clara《你好！法语 A1》上 第 1 课",
        "category": "精讲课",
        "minutes": 15,
        "detail": "打开「Clara_法语了解一下」的《你好!法语A1》入门 A1 上 第 1 课，结合本周问候与自我介绍表达，熟悉教材精讲节奏（有余力可顺手回听 Coffee Break French S1E04）。"
      },
      {
        "id": "d6t2",
        "title": "再练两个容易读偏的音",
        "category": "语音复盘",
        "minutes": 10,
        "detail": "挑出 Clara 语音入门 01–05 里最容易读偏的 2 个音（如 u/ou、鼻腔元音或辅音群），用法语助手查 5 个例词跟读。"
      },
      {
        "id": "d6t3",
        "title": "完成三分钟巴黎初遇对话",
        "category": "AI 口语",
        "minutes": 10,
        "detail": "用 A1 慢速陪练 Prompt，和 AI 完成一轮 3 分钟“巴黎初遇自我介绍+寒暄”对话，结束后记下 3 条纠错笔记。"
      }
    ],
    "prompt": "请扮演一位在巴黎新认识的朋友，和我进行法语初遇寒暄与自我介绍对话。规则：我是零基础/A1，刚学完语音入门和《你好！法语 A1》第 1 课，请你语速放慢、只用简短句子，每次只说 1–2 句并抛回一个问题；对话中不要打断纠错，等我说“结束”后，再列出 3 条最关键的改错建议。现在你先打招呼。"
  },
  {
    "title": "1 分钟验收与下周决策",
    "short": "一周验收",
    "subtitle": "脱稿录一段 1 分钟自我介绍，复盘体感，确定 A1 上册推进节奏。",
    "tasks": [
      {
        "id": "d7t1",
        "title": "录下一分钟自我介绍",
        "category": "脱稿验收",
        "minutes": 10,
        "detail": "不看稿连贯说出 5 句法语自我介绍（打招呼、名字、来自哪里、住在哪、喜欢的事），用手机录音留念。"
      },
      {
        "id": "d7t2",
        "title": "查看本周学习记录",
        "category": "数据复盘",
        "minutes": 5,
        "detail": "在打卡页面核对本周完成率、累计学习时长、收集的生词与卡壳点。"
      },
      {
        "id": "d7t3",
        "title": "规划下周《你好！法语 A1》节奏",
        "category": "节奏校准",
        "minutes": 10,
        "detail": "记录本周真实体感（哪块最顺、哪块最费劲、每天时长是否合适），确定第 2 周起跟学「Clara_法语了解一下」《你好!法语A1》上册（共 16 课）的周计划。"
      }
    ],
    "prompt": "我完成了法语零基础第 1 周打卡（已学完 Clara_法语了解一下 5 集语音入门 +《你好！法语 A1》第 1 课）！这是我录制的 5 句自我介绍文本和本周卡壳点：[粘贴内容]。请帮我做一次温和的 A1 验收点评，并告诉我第 2 周推进 A1 上册时最该优先补强的 1 个点。"
  }
];

const STORAGE_KEY = "carnet-francais.week1.v2";
const LEGACY_STORAGE_KEY = "carnet-francais.week1.v1";
const SYNC_KEY = "carnet-francais.sync.v1";
const GIST_FILE = "carnet-francais-week1.json";
const DEFAULT_DATE = "2026-11-30";
const PRESETS = [5, 10, 15, 25, 30];
const FEELINGS = ["轻松", "刚好", "偏难"];
const MINUTE = 60000;
const $ = id => document.getElementById(id);
const paths = {
  book: '<path d="M3 5c4-1 6 0 9 2 3-2 5-3 9-2v14c-4-1-6 0-9 2-3-2-5-3-9-2zM12 7v14"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 9v12"/>',
  chart: '<path d="M4 3v17h17M8 15v-4m5 4V6m5 9v-6"/>',
  archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9m-10 4h6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/>',
  checkcircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  flame: '<path d="M13 3c2 5-4 6-2 10 2-1 4-3 5-5 3 4 5 9 1 12-3 3-10 2-12-3-2-6 4-8 8-14Z"/>',
  list: '<path d="m3 6 1.5 1.5L7 4m3 2h11M3 12l1.5 1.5L7 10m3 2h11M3 18l1.5 1.5L7 16m3 2h11"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  timer: '<circle cx="12" cy="14" r="8"/><path d="M9 2h6m-3 0v4m6 1 2-2m-8 9 3-3"/>',
  reset: '<path d="M3 10a9 9 0 1 1 1 8M3 4v6h6"/>',
  play: '<path d="m7 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5v14m8-14v14" stroke-width="4"/>',
  spark: '<path d="m10 3 2.2 6.8L19 12l-6.8 2.2L10 21l-2.2-6.8L1 12l6.8-2.2zM19 2l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V3H3v13h5"/>',
  pen: '<path d="m4 20 4-1 12-12-3-3L5 16zM14 7l3 3"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>'
};
function icon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + paths[name] + '</svg>';
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function newTimer(preset = 30) { return {preset, elapsed: 0, started: null}; }
function newState() {
  return {version: 1, updatedAt: 0, start: DEFAULT_DATE, selected: 0, view: "daily", days: PLAN.map(() => ({
    done: [], custom: [], actual: 0, insights: "", vocab: "", feeling: "", timer: newTimer()
  }))};
}
function dateAt(start, index) {
  const date = new Date(start + "T12:00:00");
  date.setDate(date.getDate() + index);
  return date;
}
function dateKey(date) {
  return [String(date.getFullYear()).padStart(4,"0"), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-");
}
function validDate(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= "0001-01-01" && value <= "9999-12-25" && dateKey(dateAt(value,0)) === value;
}
function count(value, max = Number.MAX_SAFE_INTEGER) { return Number.isSafeInteger(value) && value >= 0 && value <= max; }
function validState(s) {
  if (!s || s.version !== 1 || (s.updatedAt !== undefined && !count(s.updatedAt)) || !validDate(s.start) || !count(s.selected,6) || !["daily","review"].includes(s.view) || !Array.isArray(s.days) || s.days.length !== 7) return false;
  return s.days.every((d,i) => {
    if (!d || !Array.isArray(d.custom) || !Array.isArray(d.done) || !count(d.actual) || typeof d.insights !== "string" || typeof d.vocab !== "string" || !["",...FEELINGS].includes(d.feeling)) return false;
    const ids = new Set(PLAN[i].tasks.map(t => t.id));
    for (const t of d.custom) {
      if (!t || typeof t.id !== "string" || !/^c-[\w-]+$/.test(t.id) || ids.has(t.id) || typeof t.title !== "string" || !t.title.trim() || typeof t.detail !== "string" || typeof t.category !== "string" || !t.category.trim() || !count(t.minutes,1440) || t.minutes < 1) return false;
      ids.add(t.id);
    }
    const timer = d.timer;
    return new Set(d.done).size === d.done.length && d.done.every(id => ids.has(id)) &&
      timer && count(timer.elapsed) && (timer.started === null || count(timer.started));
  }) && s.days.filter(d => d.timer.started !== null).length <= 1;
}
// Load only learning fields from backups, local storage and remote JSON.
function readState(data) { return learningState(JSON.parse(data)); }
function learningState(s) {
  if (!validState(s)) throw Error("学习记录格式无效");
  return {version: s.version, updatedAt: s.updatedAt ?? 0, start: s.start, selected: s.selected, view: s.view,
    days: s.days.map(({done, custom, actual, insights, vocab, feeling, timer}) => ({
      done, actual, insights, vocab, feeling,
      custom: custom.map(({id, title, category, detail, minutes}) => ({id, title, category, detail, minutes})),
      timer: {preset: PRESETS.includes(timer.preset) ? timer.preset : 30, elapsed: timer.elapsed, started: timer.started}
    }))};
}
function elapsed(timer, now = Date.now()) {
  const base = Number.isFinite(timer.elapsed) ? Math.max(0, timer.elapsed) : 0;
  const running = typeof timer.started === "number" ? Math.max(0, now - timer.started) : 0;
  return base + running;
}
function pause(timer, now = Date.now()) { timer.elapsed = elapsed(timer, now); timer.started = null; }
function allTasks(s,i) { return PLAN[i].tasks.concat(s.days[i].custom); }
function summary(s) {
  let done = 0, total = 0, planned = 0, actual = 0, checkedDays = 0, streak = 0;
  s.days.forEach((d,i) => {
    const tasks = allTasks(s,i);
    done += d.done.length; total += tasks.length;
    planned += tasks.reduce((sum,t) => sum + t.minutes,0); actual += d.actual;
    if (d.done.length) checkedDays++;
  });
  const last = s.days.map(d => d.done.length > 0).lastIndexOf(true);
  for (let i = last; i >= 0 && s.days[i].done.length; i--) streak++;
  return {done,total,planned,actual,checkedDays,streak,percent: Math.round(done / total * 100)};
}
function duration(ms) {
  if (ms === 0) return "0 分钟";
  if (ms < MINUTE) return Math.max(1,Math.floor(ms/1000)) + " 秒";
  return Number((ms/MINUTE).toFixed(1)) + " 分钟";
}
function dateLabel(date) { return (date.getMonth()+1) + "月" + date.getDate() + "日"; }
function dateRange(s) {
  const first = dateAt(s.start,0), last = dateAt(s.start,6);
  return first.getFullYear() + "年" + dateLabel(first) + " — " + (first.getFullYear() !== last.getFullYear() ? last.getFullYear() + "年" : "") + dateLabel(last);
}
function status(s,i) {
  const d = s.days[i];
  if (d.done.length === allTasks(s,i).length) return ["已完成","complete"];
  if (d.done.length || d.actual || d.timer.started !== null || d.timer.elapsed || d.insights || d.vocab || d.feeling) return ["进行中","partial"];
  return ["未开始",""];
}
function markdown(s) {
  const m = summary(s);
  const lines = ["# 法语入门 · 第一周复盘", "", dateRange(s), "",
    "完成 " + m.done + "/" + m.total + " 项（" + m.percent + "%），打卡 " + m.checkedDays + "/7 天，连续打卡 " + m.streak + " 天。",
    "实际学习 " + duration(m.actual) + "，预计 " + m.planned + " 分钟。",""];
  s.days.forEach((d,i) => {
    lines.push("## Day " + (i+1) + " · " + PLAN[i].title, "", dateKey(dateAt(s.start,i)) + " · " + status(s,i)[0] + " · 实际 " + duration(d.actual) + " · 体感 " + (d.feeling || "未记录"), "");
    for (const t of allTasks(s,i)) lines.push("- [" + (d.done.includes(t.id) ? "x" : " ") + "] " + t.title + "（" + t.category + "，" + t.minutes + " 分钟）");
    lines.push("", "### 今日三条收获","",d.insights || "未记录","","### 生词与卡壳点","",d.vocab || "未记录","");
  });
  return lines.join("\n");
}
let state = newState();
let storageBlocked = false;
let editingId = null;
let toastTimeout;
let copyTimeout;
function toast(message) {
  clearTimeout(toastTimeout);
  $("toast").textContent = message;
  $("toast").classList.add("visible");
  toastTimeout = setTimeout(() => $("toast").classList.remove("visible"), 3200);
}
let localStatus = "本机存储";
let config = null;
let syncDelay, activeRequest;
let checkAgain = false;
function persist() {
  if (storageBlocked) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStatus = "已保存到本机";
  } catch {
    localStatus = "本机保存失败，请导出备份";
  }
  if (!config || localStatus.includes("失败")) $("storage-status").textContent = localStatus;
}
function save() {
  state.updatedAt = Date.now();
  persist();
  if (config) {
    clearTimeout(syncDelay);
    setSyncStatus(navigator.onLine === false ? OFFLINE : "等待同步");
    syncDelay = setTimeout(syncNow, 1500);
  }
}
function load() {
  try {
    let data = localStorage.getItem(STORAGE_KEY);
    let migrated = false;
    if (data === null) {
      data = localStorage.getItem(LEGACY_STORAGE_KEY);
      migrated = data !== null;
    }
    if (data !== null) {
      state = readState(data);
      if (migrated) persist();
    } else {
      const today = dateKey(new Date());
      state.selected = Math.max(0,state.days.findIndex((_,i) => dateKey(dateAt(state.start,i)) === today));
    }
    $("storage-status").textContent = "本机存储";
  } catch {
    storageBlocked = true;
    $("storage-status").textContent = localStatus = "本机记录无法读取，请导出备份或导入恢复";
    toast("本机记录无法读取，当前操作将暂存在页面中。");
  }
}
function metric(id, value, suffix) {
  $(id).innerHTML = value + ' <small>' + suffix + '</small>';
}
function renderStats() {
  const m = summary(state);
  $("week-range").textContent = dateRange(state);
  $("ring").style.setProperty("--remaining", 100 - m.percent);
  metric("percent",m.percent,"%"); metric("finished",m.done,"/ " + m.total);
  metric("days-count",m.checkedDays,"/ 7 天");
  metric("minutes",Number((m.actual/MINUTE).toFixed(1)),"/ " + m.planned + " 分钟");
  metric("streak",m.streak,"天");
  $("start-date").value = state.start;
}
function renderDays() {
  const today = dateKey(new Date());
  const strip = $("days");
  PLAN.forEach((lesson, i) => {
    let day = strip.children[i];
    if (!day) {
      day = document.createElement("button");
      day.className = "day";
      day.dataset.day = i;
      day.innerHTML = '<span class="day-top"><b lang="en">Day ' + (i + 1) + '</b><span class="weekday"></span></span>' +
        '<span class="day-name">' + lesson.short + '</span><span class="day-bar" aria-hidden="true"><i></i></span>' +
        '<span class="day-bottom"><span class="day-status"></span><span class="day-count"></span></span>';
      strip.append(day);
    }
    const date = dateAt(state.start, i);
    const current = dateKey(date) === today;
    const [label, tone] = status(state, i);
    const weekday = "周" + "日一二三四五六"[date.getDay()];
    const done = state.days[i].done.length, total = allTasks(state, i).length;
    day.setAttribute("aria-pressed", String(state.selected === i));
    if (current) day.setAttribute("aria-current", "date");
    else day.removeAttribute("aria-current");
    day.setAttribute("aria-label", "第" + (i + 1) + "天，" + dateLabel(date) + weekday + "，" + lesson.short +
      "，" + label + "，已完成" + done + "/" + total + "项" + (current ? "，今天" : ""));
    day.dataset.state = tone;
    day.querySelector(".weekday").textContent = current ? "今天" : weekday;
    day.querySelector(".day-status").textContent = label;
    day.querySelector(".day-count").textContent = done + "/" + total;
    day.style.setProperty("--fraction", done / total);
  });
}
function categoryTone(category) {
  if (category.includes("AI")) return "violet";
  if (category.includes("听") || category.includes("开口")) return "teal";
  if (category.includes("语音") || category.includes("拼读")) return "amber";
  return "blue";
}
function renderTasks() {
  const d = state.days[state.selected];
  $("tasks").innerHTML = allTasks(state,state.selected).map(task => {
    const custom = task.id.startsWith("c-");
    return '<div class="task"><label><input type="checkbox" data-task="' + task.id + '"' + (d.done.includes(task.id) ? ' checked' : '') +
    '><span><span class="task-line"><span class="task-title">' + escapeHtml(task.title) + '</span><span class="chip" data-tone="' + categoryTone(task.category) + '">' + escapeHtml(task.category) +
    '</span><span class="task-min">' + task.minutes + ' 分钟</span></span><span class="task-detail">' + escapeHtml(task.detail) + '</span></span></label>' +
    (custom ? '<div class="task-tools"><button class="text-btn" data-edit="' + task.id + '">编辑</button><button class="text-btn" data-remove="' + task.id + '">删除</button></div>' : '') + '</div>';
  }).join("");
}
function renderTimer() {
  const d = state.days[state.selected], t = d.timer, used = elapsed(t);
  const totalSec = Math.floor(used / 1000);
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const running = typeof t.started === "number";
  const clockEl = $("clock");
  clockEl.textContent = hours > 0
    ? hours + ":" + String(mins).padStart(2,"0") + ":" + String(secs).padStart(2,"0")
    : String(mins).padStart(2,"0") + ":" + String(secs).padStart(2,"0");
  clockEl.classList.toggle("long", hours > 0);
  const dayPlanned = allTasks(state, state.selected).reduce((sum, task) => sum + task.minutes, 0) || 30;
  const ratio = Math.min(1, used / (dayPlanned * MINUTE));
  const reached = used >= dayPlanned * MINUTE;
  $("timer-status").textContent = running ? "专注中" : used ? "已暂停" : "待开始";
  $("timer-status").classList.toggle("running", running);
  $("dial-value").style.strokeDashoffset = 100 * (1 - ratio);
  $("dial-value").classList.toggle("reached", reached);
  $("clock-caption").textContent = reached ? "已达今日预计" : "已专注时长";
  const verb = running ? "暂停计时" : used ? "继续计时" : "开始计时";
  const toggle = $("timer-toggle");
  if (toggle.dataset.label !== verb) {
    toggle.innerHTML = '<i class="icon">' + icon(running ? "pause" : "play") + '</i>' + verb;
    toggle.dataset.label = verb;
  }
  toggle.disabled = false;
  $("timer-log").disabled = used < 1000;
  $("timer-log").textContent = used >= 1000 ? "记入当天 · " + duration(used) : "记入当天学习时长";
  $("day-minutes").textContent = duration(d.actual);
}
function renderReview() {
  $("trend").innerHTML = state.days.map((d,i) => '<div><b>Day ' + (i+1) + '</b><span>' + (d.feeling || "未记录") + '</span></div>').join("");
  $("review-days").innerHTML = state.days.map((d,i) => '<article class="panel review-entry"><span class="lesson-meta">Day ' + (i+1) + ' · ' + dateLabel(dateAt(state.start,i)) + '</span><h3>' +
    PLAN[i].title + '</h3><p class="muted">' + d.done.length + '/' + allTasks(state,i).length + ' 项 · ' + duration(d.actual) + ' · ' + (d.feeling || "体感未记录") +
    '</p><dl><dt>今日三条收获</dt><dd>' + escapeHtml(d.insights || "未记录") + '</dd><dt>生词与卡壳点</dt><dd>' + escapeHtml(d.vocab || "未记录") + '</dd></dl><button class="text-btn" data-review-day="' + i + '">查看当天清单</button></article>').join("");
}
// Critically damped spring. Retargeting preserves both position and velocity.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const segment = { position: 0, velocity: 0, target: 0, frame: 0, time: 0, initialized: false };
function positionSegment() {
  document.querySelector(".segment-thumb").style.transform = "translateX(" + (segment.position * 100) + "%)";
}
function stepSegment(time) {
  const dt = Math.max(0, (time - segment.time) / 1000);
  const omega = 2 * Math.PI / 0.30;
  const offset = segment.position - segment.target;
  const rate = segment.velocity + omega * offset;
  const decay = Math.exp(-omega * dt);
  segment.position = segment.target + (offset + rate * dt) * decay;
  segment.velocity = (segment.velocity - omega * rate * dt) * decay;
  segment.time = time;
  if (Math.abs(segment.position - segment.target) < 0.0005 && Math.abs(segment.velocity) < 0.01) {
    segment.position = segment.target;
    segment.velocity = segment.frame = 0;
  } else {
    segment.frame = requestAnimationFrame(stepSegment);
  }
  positionSegment();
}
function syncSegment() {
  segment.target = state.view === "review" ? 1 : 0;
  if (!segment.initialized || reduceMotion.matches) {
    cancelAnimationFrame(segment.frame);
    segment.frame = segment.velocity = 0;
    segment.position = segment.target;
    segment.initialized = true;
    positionSegment();
  } else if (!segment.frame && segment.position !== segment.target) {
    segment.time = performance.now();
    segment.frame = requestAnimationFrame(stepSegment);
  }
}
reduceMotion.addEventListener("change", syncSegment);
function render() {
  renderStats();
  const reviewing = state.view === "review";
  syncSegment();
  $("daily-tab").setAttribute("aria-pressed",String(!reviewing));
  $("review-tab").setAttribute("aria-pressed",String(reviewing));
  $("daily-view").hidden = reviewing; $("review-view").hidden = !reviewing;
  if (reviewing) { renderReview(); return; }
  renderDays();
  revealSelectedDay();
  const i = state.selected, lesson = PLAN[i], d = state.days[i];
  $("day-badge").textContent = "Day " + (i+1);
  $("lesson-meta").textContent = dateLabel(dateAt(state.start,i)) + " · 预计 " + allTasks(state,i).reduce((sum,t) => sum+t.minutes,0) + " 分钟";
  $("lesson-title").textContent = lesson.title;
  $("lesson-subtitle").textContent = lesson.subtitle;
  $("prompt-text").textContent = lesson.prompt;
  clearTimeout(copyTimeout); $("copy").querySelector("span").textContent = "复制指令";
  $("insights").value = d.insights; $("vocab").value = d.vocab;
  for (const btn of $("feelings").children) btn.setAttribute("aria-pressed",String(btn.textContent === d.feeling));
  renderTasks(); renderTimer();
}
function commit() { save(); render(); }
function selectDay(i) {
  state.selected = i; state.view = "daily"; persist(); render();
}
function revealSelectedDay() {
  const strip = $("days"), day = strip.children[state.selected];
  if (day.offsetLeft < strip.scrollLeft || day.offsetLeft + day.offsetWidth > strip.scrollLeft + strip.clientWidth) {
    strip.scrollLeft = day.offsetLeft - (strip.clientWidth - day.offsetWidth) / 2;
  }
}
function taskForm(id = null) {
  editingId = id;
  const task = state.days[state.selected].custom.find(t => t.id === id);
  $("form-title").textContent = task ? "编辑事项" : "添加事项";
  $("task-name").value = task?.title || ""; $("task-detail").value = task?.detail || "";
  $("task-category").value = task?.category || "补充练习"; $("task-time").value = task?.minutes || 5;
  $("task-dialog").showModal(); $("task-name").focus();
}
function settleTimers() {
  if (state.view === "daily") renderTimer();
}
function download(contents, type, extension) {
  const url = URL.createObjectURL(new Blob([contents],{type}));
  const a = document.createElement("a");
  a.href = url; a.download = "法语第一周-" + state.start + "." + extension;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url),2000);
}
function exportMarkdown() { download(markdown(state),"text/markdown;charset=utf-8","md"); }
function backup() {
  const snapshot = JSON.parse(JSON.stringify(state));
  snapshot.days.forEach(d => pause(d.timer));
  download(JSON.stringify(snapshot,null,2),"application/json","json");
}
function copyFallback(value, trigger = $("copy")) {
  const field = document.createElement("textarea");
  field.value = value; field.style.cssText = "position:fixed;top:0;left:-10000px";
  (trigger.closest("dialog") || document.body).append(field); field.select();
  let ok;
  try { ok = document.execCommand("copy"); } finally { field.remove(); trigger.focus(); }
  return ok;
}
async function copyPrompt() {
  const i = state.selected, value = PLAN[i].prompt;
  try {
    try { await navigator.clipboard.writeText(value); }
    catch { if (!copyFallback(value)) throw Error("copy failed"); }
    if (i === state.selected) {
      const label = $("copy").querySelector("span"); label.textContent = "已复制";
      clearTimeout(copyTimeout); copyTimeout = setTimeout(() => { label.textContent = "复制指令"; },2000);
    }
    toast("已复制 Day " + (i+1) + " 陪练指令");
  } catch { toast("浏览器未允许复制，请选中指令文字复制。"); }
}

const OFFLINE = "离线暂存，联网后自动同步";

function setSyncStatus(message, tone = "") {
  $("sync-status").textContent = message;
  $("sync-status").dataset.tone = tone;
  $("storage-status").textContent = config && !storageBlocked && !localStatus.includes("失败") ? message : localStatus;
}
function applyState(next) {
  if ($("task-dialog").open) $("task-dialog").close();
  state = next;
  render();
}
function showLinkFeedback(message) {
  $("link-feedback").hidden = !message;
  $("link-feedback").textContent = message;
}
function fillSyncForm() {
  $("sync-token").value = "";
  $("sync-token").placeholder = config ? "已保存，可输入新 Token" : "仅需 gist 权限，也可粘贴手机绑定链接";
  $("sync-gist").value = config?.gistId || "";
  $("sync-now").disabled = $("sync-disconnect").disabled = !config;
  $("sync-link").disabled = !config?.gistId;
  showLinkFeedback("");
}
function parseConfig(value, allowEmptyId) {
  if (!value || typeof value.token !== "string" || !/^[!-~]+$/.test(value.token)) throw Error("请填写有效的 GitHub Token");
  if (typeof value.gistId !== "string" || !(allowEmptyId && value.gistId === "" || /^[a-f\d]+$/i.test(value.gistId))) {
    throw Error("请核对 Gist ID");
  }
  return {token: value.token, gistId: value.gistId};
}
function changeConfig(next, write = true) {
  if (write) {
    if (next) localStorage.setItem(SYNC_KEY, JSON.stringify(next));
    else localStorage.removeItem(SYNC_KEY);
  }
  activeRequest?.abort();
  clearTimeout(syncDelay);
  checkAgain = false;
  config = next;
  fillSyncForm();
  setSyncStatus(config ? "等待同步" : "未开启");
}
function loadConfig() {
  try {
    const raw = localStorage.getItem(SYNC_KEY);
    changeConfig(raw ? parseConfig(JSON.parse(raw), true) : null, false);
  } catch {
    changeConfig(null, false);
    setSyncStatus("同步异常 · 无法读取本机配置", "error");
  }
}
function parseBinding(hash) {
  try {
    if (!/^#sync=[A-Za-z0-9_-]+$/.test(hash)) throw Error();
    const json = atob(hash.slice(6).replace(/-/g, "+").replace(/_/g, "/"));
    return parseConfig(JSON.parse(json), false);
  } catch { throw Error("绑定链接无效，请重新复制"); }
}
function initSync() {
  const hash = location.hash;
  if (hash.startsWith("#sync=")) {
    history.replaceState(null, "", location.pathname + location.search);
    try {
      changeConfig(parseBinding(hash));
      toast("已自动绑定云端同步");
    } catch (error) {
      loadConfig();
      toast(error instanceof DOMException ? "绑定配置保存失败，请检查本机存储" : error.message);
      return;
    }
  } else loadConfig();
  if (config) syncNow();
}
function saveSyncForm(event) {
  event.preventDefault();
  const input = $("sync-token").value.trim();
  try {
    const next = input.includes("#sync=")
      ? parseBinding(input.slice(input.indexOf("#sync=")))
      : parseConfig({token: input || config?.token, gistId: $("sync-gist").value.trim()}, true);
    if (next.token !== config?.token || next.gistId !== config?.gistId) changeConfig(next);
    else fillSyncForm();
    syncNow();
  } catch (error) {
    showLinkFeedback(error instanceof DOMException ? "配置保存失败，请检查本机存储" : error.message);
  }
}
async function copyBindingLink() {
  if (!config?.gistId) return;
  const url = new URL(location.href);
  url.hash = "sync=" + btoa(JSON.stringify(config)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  try {
    try { await navigator.clipboard.writeText(url.href); }
    catch { if (!copyFallback(url.href, $("sync-link"))) throw Error(); }
    showLinkFeedback(location.protocol === "file:" ? "已复制本机文件链接。手机请使用网页版地址，或填写相同的 Token 和 Gist ID。" :
      "已复制。链接含 Token，请只发给自己的设备。");
  } catch { showLinkFeedback("浏览器未允许复制，可在手机填写相同的 Token 和 Gist ID。"); }
}
async function gistRequest(settings, signal, method, body) {
  const url = "https://api.github.com/gists" + (settings.gistId ? "/" + settings.gistId : "");
  const headers = {Accept: "application/vnd.github+json", Authorization: "Bearer " + settings.token};
  if (body) headers["Content-Type"] = "application/json";
  const response = await fetch(url, {method, headers, signal, cache: "no-store", redirect: "error",
    credentials: "omit", referrerPolicy: "no-referrer", body: body && JSON.stringify(body)});
  if (!response.ok) {
    const reasons = {401: "Token 无效或已过期", 403: "请检查 gist 权限或稍后重试", 404: "找不到 Gist，请核对 ID 和权限"};
    throw Error((reasons[response.status] || "GitHub 请求失败") + "（" + response.status + "）");
  }
  return response.json();
}
async function remoteState(gist, signal) {
  if (gist.public !== false) throw Error("请选择私密 Gist");
  if (!gist.files || typeof gist.files !== "object") throw Error("无法读取 Gist 文件列表");
  const file = gist.files[GIST_FILE];
  if (!file && !gist.truncated) return null;
  if (!file) throw Error("云端文件读取不完整");
  let content = file.content;
  if (file.truncated) {
    if (typeof file.raw_url !== "string" || !file.raw_url.startsWith("https://gist.githubusercontent.com/")) {
      throw Error("云端文件读取不完整");
    }
    // The raw URL already identifies the secret Gist. Never forward the API credential.
    const response = await fetch(file.raw_url, {signal, cache: "no-store", credentials: "omit",
      referrerPolicy: "no-referrer", redirect: "error"});
    if (!response.ok) throw Error("云端文件读取不完整");
    content = await response.text();
  }
  if (typeof content !== "string") throw Error("云端文件读取不完整");
  content = content.trim();
  if (!content) return null;
  try {
    const value = JSON.parse(content);
    if (value && !Array.isArray(value) && typeof value === "object" && !Object.keys(value).length) return null;
    return learningState(value);
  } catch { throw Error("云端学习记录格式无效"); }
}
function publication() {
  // A successful first publication gives legacy records a revision fresh devices can pull.
  const revision = state.updatedAt || Date.now();
  const content = JSON.stringify({...state, updatedAt: revision});
  return {revision, files: {[GIST_FILE]: {content}}};
}
function acknowledgePublication(revision) {
  if (!state.updatedAt) { state.updatedAt = revision; persist(); }
}
async function alignGist(settings, signal) {
  // Other tabs can finish creating the Gist while this tab waits for the lock.
  const stored = JSON.parse(localStorage.getItem(SYNC_KEY));
  if (stored?.token !== settings.token || stored?.gistId !== settings.gistId) { loadConfig(); checkAgain = !!config; return; }
  if (storageBlocked) throw Error("请先导入备份恢复本机记录");
  if (!settings.gistId) {
    const {files, revision} = publication();
    const created = await gistRequest(settings, signal, "POST", {public: false, files});
    if (signal.aborted || config !== settings) return;
    if (created.public !== false) throw Error("未取得私密 Gist");
    const next = parseConfig({token: settings.token, gistId: created.id}, false);
    localStorage.setItem(SYNC_KEY, JSON.stringify(next));
    settings.gistId = next.gistId;
    acknowledgePublication(revision);
    $("sync-gist").value = next.gistId;
    $("sync-link").disabled = false;
    return;
  }
  const gist = await gistRequest(settings, signal, "GET");
  if (signal.aborted || config !== settings) return;
  const remote = await remoteState(gist, signal);
  if (signal.aborted || config !== settings) return;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const latest = readState(saved);
    if (latest.updatedAt > state.updatedAt) applyState(latest);
  }
  if (remote && remote.updatedAt > state.updatedAt) {
    applyState(remote);
    persist();
    const bound = $("toast").classList.contains("visible") && $("toast").textContent === "已自动绑定云端同步";
    toast(bound ? "已自动绑定云端同步，已同步云端最新进度" : "已同步云端最新进度");
  } else if (!remote || state.updatedAt > remote.updatedAt) {
    const {files, revision} = publication();
    await gistRequest(settings, signal, "PATCH", {files});
    if (!signal.aborted && config === settings) acknowledgePublication(revision);
  }
}
async function syncNow() {
  clearTimeout(syncDelay);
  syncDelay = null;
  if (!config) return;
  if (navigator.onLine === false) { setSyncStatus(OFFLINE); return; }
  if (activeRequest) { checkAgain = true; return; }
  const settings = config;
  const controller = new AbortController();
  activeRequest = controller;
  setSyncStatus("同步中…");
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const run = () => alignGist(settings, controller.signal);
    if (navigator.locks) await navigator.locks.request(SYNC_KEY, {signal: controller.signal}, run);
    else await run();
    if (config === settings && !controller.signal.aborted && !syncDelay && !checkAgain) {
      const time = new Date().toTimeString().slice(0,5);
      setSyncStatus("云端已同步 · " + time, "ok");
    }
  } catch (error) {
    if (config === settings) {
      if (navigator.onLine === false) setSyncStatus(OFFLINE);
      else {
        const reason = controller.signal.aborted ? "请求超时，可立即重试" :
          error instanceof TypeError ? "网络请求失败，可立即重试" : error.message;
        setSyncStatus("同步异常 · " + reason, "error");
      }
    }
  } finally {
    clearTimeout(timeout);
    activeRequest = null;
    if (checkAgain) { checkAgain = false; syncNow(); }
  }
}

function bind() {
  $("daily-tab").onclick = () => { state.view = "daily"; persist(); render(); };
  $("review-tab").onclick = () => { state.view = "review"; persist(); render(); };
  $("days").onclick = event => {
    const button = event.target.closest("[data-day]");
    if (button) { selectDay(Number(button.dataset.day)); $("days").children[state.selected].focus({preventScroll:true}); }
  };
  $("review-days").onclick = event => {
    const button = event.target.closest("[data-review-day]");
    if (button) { selectDay(Number(button.dataset.reviewDay)); $("lesson-title").scrollIntoView({block:"center"}); }
  };
  $("start-date").onchange = event => {
    const date = event.target.value;
    if (date === state.start) return;
    if (validDate(date)) { state.start = date; commit(); }
    else { event.target.value = state.start; toast("请选择有效的开始日期。"); }
  };
  $("tasks").onchange = event => {
    const box = event.target.closest("[data-task]");
    if (!box) return;
    const d = state.days[state.selected], id = box.dataset.task;
    d.done = d.done.filter(key => key !== id);
    if (box.checked) d.done.push(id);
    save(); renderDays(); renderStats();
  };
  $("tasks").onclick = event => {
    const edit = event.target.closest("[data-edit]"), remove = event.target.closest("[data-remove]");
    if (edit) taskForm(edit.dataset.edit);
    if (remove && confirm("删除这项补充练习及其打卡记录？")) {
      const d = state.days[state.selected];
      d.custom = d.custom.filter(t => t.id !== remove.dataset.remove);
      d.done = d.done.filter(id => id !== remove.dataset.remove);
      commit();
    }
  };
  $("add-task").onclick = () => taskForm();
  $("task-form").onsubmit = event => {
    event.preventDefault();
    const title = $("task-name").value.trim(), category = $("task-category").value.trim();
    if (!title || !category) {
      const input = !title ? $("task-name") : $("task-category");
      input.setCustomValidity("请填写文字。"); input.reportValidity(); input.setCustomValidity(""); return;
    }
    const custom = state.days[state.selected].custom;
    const task = {id: editingId || "c-" + crypto.getRandomValues(new Uint32Array(3)).join("-"),
      title, category, detail: $("task-detail").value.trim(), minutes: Number($("task-time").value)};
    const index = custom.findIndex(t => t.id === editingId);
    if (index >= 0 && Object.keys(task).every(key => task[key] === custom[index][key])) { $("task-dialog").close(); return; }
    if (index >= 0) custom[index] = task; else custom.push(task);
    $("task-dialog").close(); commit();
  };
  $("timer-toggle").onclick = () => {
    const t = state.days[state.selected].timer;
    if (typeof t.started === "number") {
      pause(t);
    } else {
      const now = Date.now();
      state.days.forEach(d => { if (typeof d.timer.started === "number") pause(d.timer, now); });
      t.started = now;
    }
    save();
    renderTimer();
    renderDays();
  };
  $("timer-reset").onclick = () => {
    const d = state.days[state.selected];
    if (d.timer.started === null && !d.timer.elapsed) return;
    if (elapsed(d.timer) && !confirm("重置这次计时？尚未记入的时长将被清除。")) return;
    d.timer = newTimer(d.timer.preset); commit();
  };
  $("timer-log").onclick = () => {
    const d = state.days[state.selected], used = elapsed(d.timer);
    if (used < 1000) return;
    d.actual += used; d.timer = newTimer(d.timer.preset); commit();
    toast("已将 " + duration(used) + " 记入 Day " + (state.selected+1));
  };
  for (const id of ["insights","vocab"]) {
    $(id).oninput = () => { state.days[state.selected][id] = $(id).value; save(); renderDays(); };
  }
  $("feelings").onclick = event => {
    const btn = event.target.closest("button");
    if (!btn) return;
    const d = state.days[state.selected];
    d.feeling = d.feeling === btn.textContent ? "" : btn.textContent;
    commit();
  };
  $("copy").onclick = copyPrompt;
  $("manage").onclick = () => { fillSyncForm(); $("data-dialog").showModal(); };
  $("data-dialog").addEventListener("close", () => { $("sync-token").value = ""; });
  $("sync-form").onsubmit = saveSyncForm;
  $("sync-now").onclick = syncNow;
  $("sync-link").onclick = copyBindingLink;
  $("sync-disconnect").onclick = () => { try { changeConfig(null); } catch { showLinkFeedback("断开失败，请检查本机存储"); } };
  document.querySelectorAll("[data-close]").forEach(btn => { btn.onclick = () => btn.closest("dialog").close(); });
  $("export-review").onclick = exportMarkdown;
  $("export-md").onclick = exportMarkdown;
  $("export-json").onclick = backup;
  $("import-json").onclick = () => $("import-file").click();
  $("import-file").onchange = async event => {
    const file = event.target.files[0]; event.target.value = "";
    if (!file) return;
    let next;
    try {
      next = readState(await file.text());
    } catch { alert("无法恢复。请选择此应用导出的完整 JSON 备份。"); return; }
    if (!confirm(config ? "用这份备份替换本周记录，并同步到其他设备？" : "用这份备份替换本机的本周记录？")) return;
    state = next; storageBlocked = false; $("data-dialog").close(); commit(); settleTimers(); toast("已恢复本周记录");
  };
  $("reset-week").onclick = () => {
    if (!confirm("清除本周的打卡、补充事项、计时和笔记，并恢复默认开始日期？" + (config ? "此次重置会同步到其他设备。" : ""))) return;
    state = newState(); storageBlocked = false; $("data-dialog").close(); commit(); toast("已重置本周数据");
  };
  window.addEventListener("storage",event => {
    if (event.key === SYNC_KEY || event.key === null) {
      loadConfig();
      if (config) syncNow();
    }
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try {
      const next = readState(localStorage.getItem(STORAGE_KEY));
      if (next.updatedAt >= state.updatedAt) applyState(next);
    } catch { /* Ignore an incomplete write in another tab. */ }
  });
  window.addEventListener("pageshow",settleTimers);
  document.addEventListener("visibilitychange",() => { if (!document.hidden) { settleTimers(); if (state.view === "daily") renderDays(); syncNow(); } });
  window.addEventListener("online",syncNow);
  window.addEventListener("offline",() => { if (config) setSyncStatus(OFFLINE); });
}
document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); el.setAttribute("aria-hidden","true"); });
$("feelings").innerHTML = FEELINGS.map(f => "<button>" + f + "</button>").join("");
load(); bind(); initSync(); render(); settleTimers();
setInterval(settleTimers, 250);

if ((location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")
    && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(error => console.warn("离线缓存注册失败", error));
}
