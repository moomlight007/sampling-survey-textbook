const QUESTIONS = [...QUESTIONS_TF1, ...QUESTIONS_TF2, ...QUESTIONS_SINGLE, ...QUESTIONS_POINT, ...QUESTIONS_CALC];
const TYPE_LABEL = {tf:"判断", single:"单选", point:"要点", calc:"计算"};
const SCORED = new Set(["tf","single"]);
let filter = "all";
let order = QUESTIONS.map(q => q.id);
const answers = {};
const openSet = new Set();

const $ = s => document.querySelector(s);

function current(){
  return order.map(id => QUESTIONS.find(q => q.id === id))
    .filter(q => filter === "all" || q.type === filter);
}

function markAnswer(id, val, correct){ answers[id] = {val, correct}; }

function isCorrect(q, val){
  if(q.type === "tf") return Boolean(val) === q.ans;
  if(q.type === "single") return val === q.ans;
  return false;
}

function esc(s){
  return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function fmt(s){
  s = String(s == null ? "" : s).split("§").join(String.fromCharCode(92));
  if(!window.katex) return esc(s);
  return s.split(/(\$[^$]+\$)/g).map(t => {
    if(t.length >= 2 && t[0] === "$" && t[t.length-1] === "$"){
      try{ return katex.renderToString(t.slice(1,-1), {throwOnError:false, displayMode:false}); }
      catch(e){ return esc(t); }
    }
    return esc(t);
  }).join("");
}

function render(){
  const list = $("#list");
  list.innerHTML = "";
  const qs = current();
  if(qs.length === 0){ list.innerHTML = '<div class="empty">本类暂无题目</div>'; updateStats(); return; }
  qs.forEach(q => list.appendChild(buildCard(q)));
  updateStats();
}

function buildCard(q){
  const card = document.createElement("div");
  card.className = "card";
  const ans = answers[q.id];

  const head = document.createElement("div");
  head.className = "qhead";
  const titleHtml = q.type === "calc"
    ? `<div class="calc-title">${fmt(q.title)}</div><div class="calc-signal">识别信号：${fmt(q.signal)}</div>`
    : `<div class="qtext">${fmt(q.q)}</div>`;
  head.innerHTML = `<span class="qno">${q.id+1}</span>
    <span class="badge ${q.type}">${TYPE_LABEL[q.type]}</span>
    <div style="flex:1">${titleHtml}</div>`;
  card.appendChild(head);

  if(q.type === "tf"){
    const row = document.createElement("div");
    row.className = "tfrow";
    [["正确", true], ["错误", false]].forEach(([label, v]) => {
      const b = document.createElement("button");
      b.textContent = label;
      if(ans && ans.val === v){ b.classList.add(v ? "on-t" : "on-f"); }
      b.onclick = () => {
        if(answers[q.id]) return;
        markAnswer(q.id, v, isCorrect(q, v));
        render();
      };
      row.appendChild(b);
    });
    card.appendChild(row);
  }

  if(q.type === "single"){
    const opts = document.createElement("div");
    opts.className = "opts";
    q.options.forEach((op, i) => {
      const o = document.createElement("div");
      o.className = "opt";
      const letter = String.fromCharCode(65 + i);
      o.innerHTML = `<span class="key">${letter}</span><span>${fmt(op)}</span>`;
      if(ans){
        if(i === q.ans) o.classList.add("right");
        else if(i === ans.val) o.classList.add("wrong");
      }
      o.onclick = () => {
        if(answers[q.id]) return;
        markAnswer(q.id, i, isCorrect(q, i));
        render();
      };
      opts.appendChild(o);
    });
    card.appendChild(opts);
  }

  if(q.type === "point"){
    card.appendChild(buildReveal(q, () => {
      const box = document.createElement("div");
      box.innerHTML = `<div class="ansbox"><div class="lab">参考答案</div><div>${fmt(q.ans)}</div></div>
        <div class="note">思路提示：${fmt(q.note)}</div>`;
      return box;
    }));
  }

  if(q.type === "calc"){
    card.appendChild(buildReveal(q, () => {
      const box = document.createElement("div");
      let inner;
      if(q.tpl && q.ex){
        const tpl = q.tpl.map(s => `<li>${fmt(s)}</li>`).join("");
        const ex = q.ex.map(s => `<li>${fmt(s)}</li>`).join("");
        inner = `<div class="partlab">流程模板</div><ol class="steps">${tpl}</ol>
        <div class="formula"><div class="lab">核心公式</div><div>${fmt(q.formula)}</div></div>
        <div class="partlab ex">实际例题</div><ol class="steps">${ex}</ol>
        <div class="note">${fmt(q.note)}</div>`;
      } else {
        const steps = q.steps.map(s => `<li>${fmt(s)}</li>`).join("");
        inner = `<ol class="steps">${steps}</ol>
        <div class="formula"><div class="lab">核心公式</div><div>${fmt(q.formula)}</div></div>
        <div class="note">${fmt(q.note)}</div>`;
      }
      box.innerHTML = inner;
      return box;
    }));
  }

  if(SCORED.has(q.type)){
    const fb = document.createElement("div");
    fb.className = "feedback" + (ans ? " show" : "");
    if(ans){
      const res = document.createElement("div");
      res.className = "res " + (ans.correct ? "ok" : "bad");
      res.textContent = ans.correct ? "✓ 回答正确" : "✗ 回答错误";
      const ansLine = document.createElement("div");
      ansLine.className = "ans";
      let showAns;
      if(q.type === "tf") showAns = q.ans ? "正确" : "错误";
      else showAns = String.fromCharCode(65 + q.ans) + ". " + q.options[q.ans];
      ansLine.innerHTML = "参考答案：" + fmt(showAns);
      fb.appendChild(res); fb.appendChild(ansLine);
      if(q.note){
        const note = document.createElement("div");
        note.className = "note";
        note.innerHTML = fmt(q.note);
        fb.appendChild(note);
      }
    }
    card.appendChild(fb);
  }
  return card;
}

function buildReveal(q, fillFn){
  const wrap = document.createElement("div");
  wrap.className = "reveal";
  const btn = document.createElement("button");
  btn.className = "reveal-btn" + (openSet.has(q.id) ? " open" : "");
  btn.textContent = openSet.has(q.id) ? "收起" : (q.type === "calc" ? "展开解题思路" : "展开要点");
  const box = document.createElement("div");
  box.className = "reveal-box" + (openSet.has(q.id) ? " show" : "");
  if(openSet.has(q.id)) box.appendChild(fillFn());
  btn.onclick = () => {
    if(openSet.has(q.id)) openSet.delete(q.id); else openSet.add(q.id);
    render();
  };
  wrap.appendChild(btn); wrap.appendChild(box);
  return wrap;
}

function updateStats(){
  const scored = QUESTIONS.filter(q => SCORED.has(q.type));
  let answered = 0, correct = 0;
  scored.forEach(q => {
    const a = answers[q.id];
    if(a){ answered++; if(a.correct) correct++; }
  });
  $("#stAnswered").textContent = answered;
  $("#stTotal").textContent = scored.length;
  $("#stCorrect").textContent = correct;
  $("#stAcc").textContent = answered ? Math.round(correct/answered*100) + "%" : "—";
}

document.querySelectorAll(".filters [data-f]").forEach(b => {
  b.onclick = () => {
    document.querySelectorAll(".filters [data-f]").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    filter = b.dataset.f;
    render();
  };
});

$("#btnShuffle").onclick = () => {
  order = order.sort(() => Math.random() - 0.5);
  render();
};

$("#btnReset").onclick = () => {
  current().forEach(q => { if(SCORED.has(q.type)) delete answers[q.id]; });
  render();
};

render();
