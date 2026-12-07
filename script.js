(() => {
  "use strict";
  const CFG = window.QUIZ_CONFIG, BANK = window.QUESTIONS;
  const $ = (s) => document.querySelector(s);
  const KEY_CUR = "quiz.current.v1", KEY_HIST = "quiz.history.v1";

  /* ---------- Storage ---------- */
  const Store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} }
  };

  /* ---------- Randomization (Fisher-Yates) ---------- */
  const Rand = {
    int(n) {
      if (window.crypto && crypto.getRandomValues) {
        const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n;
      }
      return Math.floor(Math.random() * n);
    },
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = this.int(i + 1);
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
  };

  /* ---------- Bank validation ---------- */
  const Bank = {
    byId: new Map(),
    init() {
      const seen = new Set();
      BANK.forEach((q) => {
        const ok = q.id && !seen.has(q.id) && q.options.some((o) => o.id === q.answer) &&
          new Set(q.options.map((o) => o.id)).size === q.options.length;
        if (!ok) console.error("Soal tidak valid / duplikat:", q.id);
        else { seen.add(q.id); this.byId.set(q.id, q); }
      });
    },
    size() { return this.byId.size; }
  };

  /* ---------- Session ---------- */
  const Session = {
    current: null,
    perSession(category) {
      if (category) return [...Bank.byId.values()].filter((q) => (q.category || "Tanpa kompetensi") === category).length;
      return Math.min(CFG.perSession || Bank.size(), Bank.size());
    },
    create(category) {
      // pilih soal acak tanpa duplikasi, lalu acak urutan opsi tiap soal
      const candidates = [...Bank.byId.values()].filter((q) =>
        !category || (q.category || "Tanpa kompetensi") === category);
      const picked = Rand.shuffle(candidates.map((q) => q.id))
        .slice(0, category ? candidates.length : this.perSession());
      const items = picked.map((id) => ({
        id, order: Rand.shuffle(Bank.byId.get(id).options.map((o) => o.id))
      }));
      this.current = {
        sid: Date.now().toString(36) + Rand.int(1e6).toString(36), category: category || null,
        status: "active", startedAt: Date.now(), items, answers: {}, index: 0, result: null
      };
      this.save();
    },
    load() {
      const s = Store.get(KEY_CUR, null);
      const valid = s && Array.isArray(s.items) && s.items.every((i) => Bank.byId.has(i.id));
      this.current = valid ? s : null;
      if (!valid && s) Store.del(KEY_CUR);
    },
    save() { if (this.current) Store.set(KEY_CUR, this.current); },
    answer(qid, oid) {
      if (this.current.status !== "active") return;
      this.current.answers[qid] = oid; this.save();
    },
    go(i) {
      if (this.current.status !== "active") return;
      this.current.index = Math.max(0, Math.min(i, this.current.items.length - 1)); this.save();
    },
    answeredCount() { return Object.keys(this.current.answers).length; },
    finish() {
      const s = this.current;
      if (s.status === "finished") return;
      let correct = 0, wrong = 0, skipped = 0;
      s.items.forEach(({ id }) => {
        const a = s.answers[id];
        if (!a) skipped++; else if (a === Bank.byId.get(id).answer) correct++; else wrong++;
      });
      const total = s.items.length;
      // kunci sesi: hasil dibekukan dan tidak dihitung ulang
      s.result = { total, correct, wrong, skipped, score: Math.round((correct / total) * 100) };
      s.status = "finished"; s.finishedAt = Date.now();
      this.save();
      const hist = Store.get(KEY_HIST, []);
      hist.unshift({ sid: s.sid, at: s.finishedAt, ...s.result });
      Store.set(KEY_HIST, hist.slice(0, 50));
    }
  };

  /* ---------- UI ---------- */
  const UI = {
    show(name) {
      ["welcome", "quiz", "result"].forEach((v) => { $("#view-" + v).hidden = v !== name; });
      window.scrollTo(0, 0);
    },
    esc(t) { const d = document.createElement("div"); d.textContent = t; return d.innerHTML; },
    welcome() {
      const n = Session.perSession();
      document.title = CFG.title;
      $("#w-title").textContent = CFG.title;
      $("#w-desc").textContent = CFG.description;
      $("#w-count").textContent = Bank.size() + " soal";
      $("#w-time").textContent = n + " soal";
      const groups = new Map();
      Bank.byId.forEach((q) => {
        const category = q.category || "Tanpa kompetensi";
        groups.set(category, (groups.get(category) || 0) + 1);
      });
      const competencyBox = $("#w-competencies");
      competencyBox.innerHTML = "";
      groups.forEach((count, category) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "competency-btn";
        const label = document.createElement("span");
        label.className = "competency-name";
        label.textContent = category;
        const total = document.createElement("span");
        total.className = "competency-count";
        total.textContent = count + " soal";
        button.append(label, total);
        button.onclick = () => startNew(category);
        competencyBox.appendChild(button);
      });
      const active = Session.current && Session.current.status === "active";
      $("#btn-resume").hidden = !active;
      $("#btn-start").textContent = active ? "Mulai Sesi Gabungan Baru" : "Mulai Sesi Gabungan";
      this.history();
      this.show("welcome");
    },
    history() {
      const h = Store.get(KEY_HIST, []);
      const box = $("#w-history");
      if (!h.length) { box.innerHTML = ""; return; }
      const fmt = (t) => new Date(t).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
      box.innerHTML = "<h3>Riwayat Sesi</h3><ul>" + h.map((x) =>
        `<li><span>${fmt(x.at)} · ${x.correct}/${x.total} benar</span><span>${x.score}%</span></li>`).join("") +
        '</ul><button class="btn link" id="btn-clear">Hapus riwayat</button>';
      $("#btn-clear").onclick = () => {
        if (confirm("Hapus seluruh riwayat sesi?")) { Store.del(KEY_HIST); this.history(); }
      };
    },
    quiz() {
      const s = Session.current, total = s.items.length, i = s.index;
      const item = s.items[i], q = Bank.byId.get(item.id), sel = s.answers[item.id];
      $("#q-counter").textContent = `Pertanyaan ${i + 1} dari ${total}`;
      $("#q-answered").textContent = `${Session.answeredCount()} terjawab`;
      $("#q-bar").style.width = ((i + 1) / total * 100) + "%";
      $("#q-text").textContent = q.question;
      const box = $("#q-options"); box.innerHTML = "";
      item.order.forEach((oid, k) => {
        const o = q.options.find((x) => x.id === oid);
        const b = document.createElement("button");
        b.type = "button";
        b.className = "opt" + (sel === oid ? " selected" : "");
        b.setAttribute("aria-pressed", sel === oid);
        b.innerHTML = `<span class="key">${"ABCDEFGH"[k]}</span><span>${this.esc(o.text)}</span>`;
        b.onclick = () => { Session.answer(item.id, oid); this.quiz(); };
        box.appendChild(b);
      });
      $("#btn-prev").disabled = i === 0;
      const last = i === total - 1;
      $("#btn-next").textContent = last ? "Selesaikan Sesi" : "Selanjutnya";
      this.show("quiz");
    },
    confirmFinish() {
      const s = Session.current, un = s.items.length - Session.answeredCount();
      $("#m-text").textContent = un
        ? `Masih ada ${un} soal belum dijawab. Setelah diselesaikan, jawaban tidak dapat diubah.`
        : "Setelah diselesaikan, jawaban tidak dapat diubah.";
      $("#modal").hidden = false;
      $("#m-ok").focus();
    },
    result() {
      const s = Session.current;
      // review hanya dapat dibuka jika sesi sudah selesai dan terkunci
      if (!s || s.status !== "finished") return this.welcome();
      const r = s.result;
      $("#r-score").textContent = r.score + "%";
      $("#r-total").textContent = r.total;
      $("#r-correct").textContent = r.correct;
      $("#r-wrong").textContent = r.wrong;
      $("#r-skip").textContent = r.skipped;
      $("#r-review").innerHTML = s.items.map(({ id }, n) => {
        const q = Bank.byId.get(id), a = s.answers[id];
        const txt = (oid) => q.options.find((o) => o.id === oid)?.text;
        const st = !a ? "skip" : a === q.answer ? "ok" : "bad";
        const label = { ok: "Benar", bad: "Salah", skip: "Tidak dijawab" }[st];
        return `<article class="card ${st}">
          <span class="badge">${n + 1} · ${label}</span>
          <p class="q">${this.esc(q.question)}</p>
          <p><span class="lbl">Jawaban Anda</span><br>${a ? this.esc(txt(a)) : "—"}</p>
          ${st === "ok" ? "" : `<p><span class="lbl">Jawaban benar</span><br>${this.esc(txt(q.answer))}</p>`}
          ${q.explanation ? `<p class="exp"><span class="lbl">Pembahasan</span><br>${this.esc(q.explanation)}</p>` : ""}
          ${q.category ? `<p class="lbl">${this.esc(q.category)}</p>` : ""}
        </article>`;
      }).join("");
      this.show("result");
    }
  };

  /* ---------- Actions ---------- */
  function startNew(category) {
    Session.create(category);
    UI.quiz();
  }
  function next() {
    const s = Session.current;
    if (s.index === s.items.length - 1) UI.confirmFinish();
    else { Session.go(s.index + 1); UI.quiz(); }
  }

  function init() {
    Bank.init();
    if (!Bank.size()) { document.body.textContent = "Bank soal kosong atau tidak valid. Periksa questions.js."; return; }
    Session.load();
    $("#btn-start").onclick = startNew;
    $("#btn-new").onclick = () => startNew(Session.current && Session.current.category);
    $("#btn-resume").onclick = () => UI.quiz();
    $("#btn-home").onclick = () => UI.welcome();
    $("#btn-quiz-home").onclick = () => UI.welcome();
    $("#btn-prev").onclick = () => { Session.go(Session.current.index - 1); UI.quiz(); };
    $("#btn-next").onclick = next;
    $("#m-cancel").onclick = () => { $("#modal").hidden = true; };
    $("#m-ok").onclick = () => { $("#modal").hidden = true; Session.finish(); UI.result(); };
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("#modal").hidden = true; });
    const s = Session.current;
    if (s && s.status === "finished") UI.result();
    else if (s && s.status === "active") UI.quiz();
    else UI.welcome();
  }
  init();
})();
