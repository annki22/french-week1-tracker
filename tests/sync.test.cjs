// Run from any directory with: node --test tests/sync.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { randomUUID } = require("node:crypto");

const root = path.join(__dirname, "..");
const source = fs.readFileSync(path.join(root, "app.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const stateKey = "carnet-francais.week1.v2";
const configKey = "carnet-francais.sync.v1";
const filename = "carnet-francais-week1.json";
const turn = () => new Promise(resolve => setImmediate(resolve));

function gistServer() {
  const token = randomUUID();
  const id = randomUUID().replaceAll("-", "");
  const calls = [];
  const gist = {id, public: false, files: {}};
  async function request(url, init) {
    assert.equal(init.headers.Authorization, "Bearer " + token);
    assert.equal(init.cache, "no-store");
    assert.equal(url, "https://api.github.com/gists" + (init.method === "POST" ? "" : "/" + id));
    const body = init.body ? JSON.parse(init.body) : undefined;
    calls.push({method: init.method, body});
    if (body) {
      assert.ok(!init.body.includes(token));
      if (init.method === "POST") assert.equal(body.public, false);
      gist.files = {...gist.files, ...body.files};
    }
    return Response.json(gist);
  }
  return {id, token, gist, calls, request};
}

function nodeStub() {
  const children = [];
  const classes = new Set();
  const selectors = new Map();
  return {children, dataset: {}, style: {setProperty() {}}, classList: {
    add: key => classes.add(key), remove: key => classes.delete(key), contains: key => classes.has(key), toggle() {}
  }, open: false, setAttribute() {}, removeAttribute() {}, addEventListener() {}, focus() {},
    append(node) { children.push(node); }, showModal() { this.open = true; }, close() { this.open = false; },
    querySelector(key) { if (!selectors.has(key)) selectors.set(key, nodeStub()); return selectors.get(key); }};
}

// Nodes expose event handlers and text only. Browser geometry is tested separately.
function device(server, {stored = {}, hash = "", beforeFetch, online = true} = {}) {
  const ids = new Map([...html.matchAll(/\bid="([^"]+)"/g)].map(m => [m[1], nodeStub()]));
  const $ = id => { assert.ok(ids.has(id), id); return ids.get(id); };
  const memory = new Map(Object.entries(stored));
  const url = new URL("https://example.test/week/?launch=pwa" + hash);
  const events = {}, timers = new Map();
  let sequence = 0, now = 11000, clipboard;
  const clock = ms => { now = ms; };
  const localStorage = {
    getItem: k => memory.get(k) ?? null, setItem: (k,v) => memory.set(k,v), removeItem: k => memory.delete(k)
  };
  const document = {getElementById: $, createElement: nodeStub, querySelectorAll: () => [],
    querySelector: nodeStub, addEventListener: (k,fn) => { events[k] = fn; }};
  const navigator = {onLine: online, clipboard: {writeText: async value => { clipboard = value; }}};
  const context = vm.createContext({
    Date: class extends Date { static now() { return now; } }, document, localStorage, location: url,
    history: {replaceState: (_,__, target) => { url.href = new URL(target,url).href; }}, navigator,
    URL, Blob, AbortController, DOMException, btoa, atob, crypto: globalThis.crypto,
    window: {addEventListener: (k,fn) => { events[k] = fn; }},
    confirm: () => true, matchMedia: () => ({matches: true, addEventListener() {}}), cancelAnimationFrame() {},
    setTimeout: (fn,ms) => { timers.set(++sequence,{fn,ms}); return sequence; }, clearTimeout: key => timers.delete(key),
    setInterval() {}, fetch: async (...args) => {
      if (beforeFetch) await beforeFetch({url, memory}, ...args);
      return server.request(...args);
    }
  });
  const run = code => vm.runInContext(code,context);
  run(source);
  const snapshot = () => JSON.parse(run("JSON.stringify(state)"));
  const configure = async (id = server.id) => {
    $("sync-token").value = server.token;
    $("sync-gist").value = id;
    $("sync-form").onsubmit({preventDefault() {}});
    await turn();
  };
  const input = (id, value) => { $(id).value = value; $(id).oninput(); };
  const flush = async () => {
    const matching = [...timers].filter(([,t]) => t.ms === 1500);
    assert.equal(matching.length, 1, "one pending debounced sync");
    const [key,timer] = matching[0]; timers.delete(key); await timer.fn(); await turn();
  };
  return {$, memory, run, snapshot, configure, clock, flush, input, events, navigator, url, clipboard: () => clipboard};
}

test("首次创建私密 Gist，手机从链接拉取；JSON 导出隔离凭据与运行中计时", async () => {
  const s = gistServer(), mac = device(s);
  mac.input("insights","Bonjour !");
  mac.$("timer-toggle").onclick();
  mac.clock(16000);
  await mac.configure("");
  assert.deepEqual(s.calls.map(c => c.method), ["POST"]);
  assert.deepEqual(JSON.parse(mac.memory.get(configKey)), {token:s.token, gistId:s.id});
  assert.equal(JSON.parse(s.gist.files[filename].content).days[0].timer.started,11000);
  assert.match(mac.$("storage-status").textContent, /云端已同步 · \d\d:\d\d/);
  await mac.$("sync-link").onclick();
  const link = new URL(mac.clipboard());
  assert.match(link.hash, /^#sync=[A-Za-z0-9_-]+$/);
  const phone = device(s, {hash: link.hash, beforeFetch: ({url,memory}) => {
    assert.equal(url.hash,""); assert.equal(url.search,"?launch=pwa");
    assert.equal(JSON.parse(memory.get(configKey)).gistId,s.id);
  }});
  await turn();
  assert.equal(phone.url.hash,"");
  assert.deepEqual(phone.snapshot(),mac.snapshot());
  assert.match(phone.$("toast").textContent,/已自动绑定/);
  assert.equal(phone.$("insights").value,"Bonjour !");
  mac.run("download = text => { globalThis.exported = text; }");
  mac.$("export-json").onclick();
  const json = mac.run("exported");
  assert.ok(!json.includes(s.token) && !json.includes(s.id) && !/"(token|gistId)"/.test(json));
  assert.deepEqual(JSON.parse(json).days[0].timer,{preset:30,elapsed:5000,started:null});
  assert.equal(mac.snapshot().days[0].timer.started,11000);
  assert.deepEqual(s.calls.map(c=>c.method),["POST","GET"]);
});

test("旧版时间戳为 0；更新的记录拉取或推送，相等时只读取", async () => {
  const s = gistServer(), base = device(s).snapshot();
  delete base.updatedAt; base.days[0].vocab = "ancien";
  const d = device(s, {stored:{[stateKey]:JSON.stringify(base)}});
  assert.equal(d.snapshot().updatedAt,0);
  s.gist.files[filename] = {content:JSON.stringify(base)};
  await d.configure();
  assert.deepEqual(s.calls.map(c=>c.method),["GET"]);
  d.clock(18000); d.input("vocab","mot"); d.clock(19000); d.input("vocab","deux mots");
  assert.equal(d.snapshot().updatedAt,19000);
  assert.equal(s.calls.length,1);
  await d.flush();
  assert.deepEqual(s.calls.map(c=>c.method),["GET","GET","PATCH"]);
  assert.equal(JSON.parse(s.gist.files[filename].content).days[0].vocab,"deux mots");
  const remote = {...base,updatedAt:21000}; remote.days[0].vocab="nuage";
  s.gist.files[filename].content = JSON.stringify(remote);
  d.events.visibilitychange(); await turn();
  assert.equal(d.snapshot().updatedAt,21000);
  assert.equal(d.$("vocab").value,"nuage");
  await d.$("sync-now").onclick();
  assert.deepEqual(s.calls.slice(3).map(c=>c.method),["GET","GET"]);
});

test("旧版记录首次发布后，新手机可获得已有进度；空占位可初始化", async () => {
  for (const create of [true,false]) {
    const s = gistServer(), legacy = device(s).snapshot();
    delete legacy.updatedAt; legacy.days[2].insights="parler";
    const d = device(s,{stored:{"carnet-francais.week1.v1":JSON.stringify(legacy)}});
    assert.equal(d.snapshot().updatedAt,0);
    s.gist.files[filename] = {content:"{}"};
    await d.configure(create ? "" : s.id);
    const phone = device(s);
    await phone.configure();
    assert.equal(phone.snapshot().days[2].insights,"parler");
    assert.ok(phone.snapshot().updatedAt > 0);
  }
});

test("异常、公开 Gist 和不完整的文件保留双端数据；断开后不再发送", async () => {
  const s = gistServer(), d = device(s);
  d.input("insights","bonjour");
  for (const [isPublic,file,error] of [
    [true,{content:""},"私密"], [false,{content:"{"},"格式无效"], [false,{content:"",truncated:true},"读取不完整"]
  ]) {
    s.gist.public=isPublic; s.gist.files[filename]=file;
    await d.configure();
    assert.ok(d.$("sync-status").textContent.includes(error));
    assert.equal(d.snapshot().days[0].insights,"bonjour");
  }
  s.request = async () => new Response(null,{status:401});
  await d.$("sync-now").onclick(); assert.match(d.$("storage-status").textContent,/401/);
  d.$("sync-disconnect").onclick();
  assert.equal(d.memory.has(configKey),false);
  assert.equal(d.$("sync-link").disabled,true);
  assert.ok(s.calls.every(c=>c.method === "GET"));
});

test("离线可编辑，重连发送最新版本；正在推送时的编辑仍会发送", async () => {
  const s = gistServer(), d = device(s, {online:false});
  await d.configure("");
  d.input("insights","离线");
  assert.match(d.$("storage-status").textContent,/离线暂存/);
  assert.equal(s.calls.length,0);
  d.navigator.onLine=true; await d.events.online();
  const request = s.request;
  let release, started;
  const begun = new Promise(resolve => { started=resolve; });
  s.request = async (url,init) => {
    if (init.method === "PATCH") { started(); await new Promise(resolve=>{release=resolve;}); }
    return request(url,init);
  };
  d.clock(12000); d.input("vocab","un");
  const first=d.flush(); await begun;
  d.clock(13000); d.input("vocab","deux");
  release(); await first;
  assert.equal(JSON.parse(s.gist.files[filename].content).days[0].vocab,"un");
  s.request=request; await d.flush();
  assert.equal(JSON.parse(s.gist.files[filename].content).days[0].vocab,"deux");
});

test("无效绑定链接也清理 hash；导入只读取学习字段，恢复与重置计为新修改", async () => {
  const s=gistServer(), d=device(s,{hash:"#sync=invalid"});
  assert.equal(d.url.hash,""); assert.equal(d.memory.has(configKey),false);
  const backup=d.snapshot();
  backup.token=s.token; backup.days[0].timer.token=s.token;
  d.clock(35000);
  await d.$("import-file").onchange({target:{files:[{text:async()=>JSON.stringify(backup)}]}});
  assert.ok(!d.memory.get(stateKey).includes(s.token));
  assert.equal(d.snapshot().updatedAt,35000);
  d.clock(36000); d.$("reset-week").onclick();
  assert.equal(d.snapshot().updatedAt,36000);
});

test("Clara 七天课程、正计时和所有编辑入口继续工作；浏览和计时走秒不改时间戳", () => {
  const d=device(gistServer());
  assert.equal(d.run("PLAN.length"),7);
  assert.deepEqual(JSON.parse(d.run("JSON.stringify(PLAN.map(l=>l.tasks.length))")),[4,3,3,3,3,3,3]);
  assert.equal(d.run("summary(state).planned"),250);
  assert.ok(d.run("PLAN.slice(0,6).every(l=>l.tasks.some(t=>t.title.includes('Clara')))"));
  let time=100000;
  function edit(fn) { d.clock(++time); fn(); assert.equal(d.snapshot().updatedAt,time); }
  const clickTask = checked => d.$("tasks").onchange({target:{closest:()=>({dataset:{task:"d1t1"},checked})}});
  edit(()=>clickTask(true)); edit(()=>clickTask(false));
  edit(()=>d.$("start-date").onchange({target:{value:"2027-01-01"}}));
  edit(()=>d.$("feelings").onclick({target:{closest:()=>({textContent:"刚好"})}}));
  edit(()=>d.input("insights","salut")); edit(()=>d.input("vocab","merci"));
  d.run("taskForm()"); d.$("task-name").value="écouter";
  const submit=()=>d.$("task-form").onsubmit({preventDefault(){}});
  edit(submit);
  const id=d.snapshot().days[0].custom[0].id;
  d.run("taskForm("+JSON.stringify(id)+")"); d.$("task-name").value="parler"; edit(submit);
  edit(()=>d.$("tasks").onclick({target:{closest:q=>q==="[data-remove]" ? {dataset:{remove:id}} : null}}));
  edit(()=>d.$("timer-toggle").onclick());
  time+=2700000; d.clock(time); d.run("settleTimers()");
  assert.equal(d.$("clock").textContent,"45:00");
  assert.ok(d.snapshot().updatedAt<time);
  edit(()=>d.$("timer-toggle").onclick()); edit(()=>d.$("timer-toggle").onclick()); edit(()=>d.$("timer-log").onclick());
  assert.ok(d.snapshot().days[0].actual>=2700000);
  edit(()=>d.$("timer-toggle").onclick()); edit(()=>d.$("timer-reset").onclick());
  d.clock(time+100); d.$("review-tab").onclick(); d.run("selectDay(5)");
  assert.equal(d.snapshot().updatedAt,time);
});

test("离线缓存跳过 GitHub API 的 GET、POST、PATCH", () => {
  const events = {}, scope="https://example.test/week/";
  vm.runInNewContext(fs.readFileSync(path.join(root,"sw.js"),"utf8"),{self:{
    registration:{scope},addEventListener:(type,fn)=>{events[type]=fn;}
  },URL});
  for (const method of ["GET","POST","PATCH"]) {
    const request=new Request("https://api.github.com/gists/abcd",{method});
    events.fetch({request,respondWith(){assert.fail("intercepted GitHub API");}});
  }
});

test("较大文件通过 GitHub 原文拉取，原文请求不带 Token", async () => {
  const s=gistServer(), d=device(s), remote=d.snapshot();
  remote.updatedAt=50000; remote.days[0].vocab="grande leçon";
  const raw="https://gist.githubusercontent.com/example/"+s.id+"/raw/revision/"+filename;
  s.gist.files[filename]={truncated:true,content:"{",raw_url:raw};
  const request=s.request;
  let rawReads=0;
  s.request=async (url,init) => {
    if (url !== raw) return request(url,init);
    rawReads++;
    assert.equal(init.headers,undefined); assert.equal(init.cache,"no-store");
    assert.equal(init.credentials,"omit");
    return Response.json(remote);
  };
  await d.configure();
  assert.equal(rawReads,1);
  assert.equal(d.snapshot().days[0].vocab,"grande leçon");
});

test("慢速拉取期间断开同步，迟到的响应不能替换本机记录", async () => {
  const s=gistServer(), d=device(s), remote=d.snapshot();
  remote.updatedAt=90000; remote.days[0].insights="remote";
  s.gist.files[filename]={content:JSON.stringify(remote)};
  const request=s.request;
  let release;
  s.request=async (...args) => {
    await new Promise(resolve=>{release=resolve;});
    return request(...args);
  };
  await d.configure();
  d.$("sync-disconnect").onclick();
  release(); await turn();
  assert.equal(d.snapshot().days[0].insights,"");
  assert.equal(d.memory.has(configKey),false);
  assert.equal(d.$("sync-status").textContent,"未开启");
});
