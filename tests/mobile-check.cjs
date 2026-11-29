// Generate an isolated desktop-browser check without starting a browser.
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const root = path.join(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");

async function checkMobile() {
  const results = [];
  const check = (condition, name) => {
    if (!condition) throw Error(name);
    results.push(name);
  };
  const el = id => document.getElementById(id);
  try {
    check(innerWidth === 390, "视口宽度 390px");
    el("manage").click();
    await new Promise(resolve => setTimeout(resolve, 350));
    const dialog = el("data-dialog"), bounds = dialog.getBoundingClientRect();
    check(dialog.open && dialog.scrollWidth <= dialog.clientWidth && bounds.left >= 0 && bounds.right <= innerWidth, "数据管理弹窗无横向溢出");
    check([...dialog.querySelectorAll("input:not([hidden]),button")].every(control => {
      const r = control.getBoundingClientRect();
      return r.width > 0 && r.left >= bounds.left && r.right <= bounds.right;
    }), "字段和按钮均位于弹窗内");
    check(el("sync-token").type === "password" && el("sync-link").disabled, "密码框和未绑定时的按钮状态");
    dialog.querySelector("[data-close]").click();
    check(el("days").children.length === 7 && el("finished").textContent.includes("22"), "七天课程共 22 项");
    for (let i = 0; i < 7; i++) {
      el("days").children[i].click();
      check(el("lesson-title").textContent && el("prompt-text").textContent.includes("Clara"), "Day " + (i+1) + " 课程与陪练");
    }
    el("tasks").querySelector("input").click();
    el("timer-toggle").click();
    await new Promise(resolve => setTimeout(resolve, 1600));
    el("timer-toggle").click();
    check(el("timer-status").textContent === "已暂停" && !el("timer-log").disabled, "正计时可启动和暂停");
    el("timer-log").click();
    check(el("clock").textContent === "00:00" && el("day-minutes").textContent.includes("秒"), "时长记入当天并归零");
    parent.postMessage({result: results.length + " 项通过\n" + results.join("\n")}, "*");
  } catch (error) {
    parent.postMessage({result: "未通过 · " + error.message}, "*");
  }
}

const fixtureStorage = [
  'const memory = new Map();',
  'Object.defineProperty(window,"localStorage",{value:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)}});'
].join("\n");
let fixture = read("index.html")
  .replace(/<link rel="(?:apple-touch-icon|manifest)"[^>]*>/g,"")
  .replace('<link rel="stylesheet" href="styles.css">', () => "<style>"+read("styles.css")+"</style>")
  .replace('<script defer src="app.js"></script>','')
  .replace('src="paris.jpg"', 'src="data:image/jpeg;base64,'+fs.readFileSync(path.join(root,"paris.jpg")).toString("base64")+'"')
  .replace('</body>', () => '<script>'+fixtureStorage+'\n'+read("app.js")+'\n('+checkMobile.toString()+')();</script></body>');
const out = path.join(os.tmpdir(), "carnet-mobile-check.html");
const page = `<!doctype html><meta charset="utf-8"><title>法语手记 · 手机验收</title>
<style>body{font:16px system-ui}iframe{width:390px;height:844px;border:1px solid #aaa}pre{white-space:pre-wrap}</style>
<h1>390 × 844 手机验收</h1><pre id="results" role="status">运行中…</pre>
<iframe id="phone" title="法语手记测试视口" sandbox="allow-scripts"></iframe>
<script>
const frame = document.getElementById("phone"), output = document.getElementById("results");
const timeout = setTimeout(() => output.textContent = "未通过 · 页面未返回验收结果",12000);
addEventListener("message", e => { if (e.source === frame.contentWindow && e.data?.result) { clearTimeout(timeout); output.textContent=e.data.result; } });
frame.srcdoc = ${JSON.stringify(fixture).replaceAll("<","\\u003c")};
</script>`;
fs.writeFileSync(out, page);
console.log(out);
