(() => {
  "use strict";

  // ---------- Data prep ----------
  const uniq = (arr) => [...new Set(arr.map((s) => s.trim()).filter(Boolean))];
  const splitPipe = (s) => uniq(s.split("|"));
  const splitWs = (s) => uniq(s.split(/\s+/));
  const titleCase = (w) => w.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join("-");

  const words = splitWs(WORDS_RAW).map(titleCase);
  const phrases = uniq(PHRASES_RAW.split("\n"));
  const genres = uniq(GENRES.split("\n")).map((line) => {
    const [name, blurb = ""] = line.split("|");
    return { name: name.trim(), blurb: blurb.trim() };
  });

  const P = {
    adj: splitWs(PHRASE_PARTS.adjectives),
    noun: splitWs(PHRASE_PARTS.nouns),
    of: splitPipe(PHRASE_PARTS.ofs),
    place: splitPipe(PHRASE_PARTS.places),
    prep: splitPipe(PHRASE_PARTS.placePreps),
    owner: splitPipe(PHRASE_PARTS.owners),
    thing: splitPipe(PHRASE_PARTS.possessions),
    verb: splitPipe(PHRASE_PARTS.verbs),
  };

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const article = (w) => (/^[aeiou]/i.test(w) ? "An" : "A");

  // Each template: weight (how often it's chosen), size (unique outputs), make().
  const templates = [
    { w: 5, size: P.adj.length * P.noun.length, make: () => `The ${pick(P.adj)} ${pick(P.noun)}` },
    { w: 3, size: P.adj.length * P.noun.length, make: () => { const a = pick(P.adj); return `${article(a)} ${a} ${pick(P.noun)}`; } },
    { w: 3, size: P.noun.length * P.of.length, make: () => `${pick(P.noun)} of ${pick(P.of)}` },
    { w: 3, size: P.prep.length * P.place.length, make: () => `${pick(P.prep)} ${pick(P.place)}` },
    { w: 3, size: P.owner.length * P.thing.length, make: () => `The ${pick(P.owner)}'s ${pick(P.thing)}` },
    { w: 2, size: P.noun.length * P.verb.length, make: () => `When the ${pick(P.noun)} ${pick(P.verb)}` },
    { w: 2, size: P.noun.length * (P.noun.length - 1), make: () => { const a = pick(P.noun); let b; do { b = pick(P.noun); } while (b === a); return `${a} and ${b}`; } },
    { w: 1, size: P.noun.length, make: () => `The Last ${pick(P.noun)}` },
    { w: 1, size: P.noun.length, make: () => `Only One ${pick(P.noun)}` },
    { w: 1, size: P.noun.length, make: () => `Keeper of the ${pick(P.noun)}` },
  ];
  const totalWeight = templates.reduce((s, t) => s + t.w, 0);
  const generatedCount = templates.reduce((s, t) => s + t.size, 0);

  function generatedPhrase() {
    let r = Math.random() * totalWeight;
    for (const t of templates) {
      if ((r -= t.w) < 0) return t.make();
    }
    return templates[0].make();
  }

  // Phrases mode: mostly hand-picked phrases, sometimes a generated one.
  const CURATED_SHARE = 0.6;
  const randomPhrase = () => (Math.random() < CURATED_SHARE ? pick(phrases) : generatedPhrase());
  const randomTheme = (mode) => (mode === "phrases" ? randomPhrase() : pick(words));

  // ---------- State ----------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  const state = {
    mode: store.get("jamseed.mode") === "phrases" ? "phrases" : "words",
    locks: { theme: false, genre: false },
    theme: "",
    genre: null,
    history: [],
  };

  // ---------- DOM ----------
  const $ = (s) => document.querySelector(s);
  const themeEl = $("#themeValue");
  const genreEl = $("#genreValue");
  const blurbEl = $("#genreBlurb");
  const toggle = $("#phraseToggle");
  const wordsLabel = $("#wordsLabel");
  const phrasesLabel = $("#phrasesLabel");
  const historyList = $("#historyList");
  const historySection = $("#historySection");
  const toastEl = $("#toast");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function render() {
    themeEl.textContent = state.theme;
    genreEl.textContent = state.genre.name;
    blurbEl.textContent = state.genre.blurb;
    themeEl.classList.remove("rolling");
    genreEl.classList.remove("rolling");
  }

  function renderMode() {
    toggle.checked = state.mode === "phrases";
    wordsLabel.classList.toggle("active", state.mode === "words");
    phrasesLabel.classList.toggle("active", state.mode === "phrases");
  }

  function renderLocks() {
    document.querySelectorAll(".lock").forEach((btn) => {
      const slot = btn.dataset.slot;
      const on = state.locks[slot];
      btn.setAttribute("aria-pressed", String(on));
      btn.querySelector(".lock-text").textContent = on ? "Locked" : "Lock";
      btn.closest(".card").classList.toggle("locked", on);
    });
  }

  function renderHistory() {
    historySection.hidden = state.history.length === 0;
    historyList.replaceChildren(
      ...state.history.map((h) => {
        const li = document.createElement("li");
        const b = document.createElement("button");
        b.type = "button";
        b.title = "Restore this prompt";
        b.innerHTML = '<span class="h-theme"></span><span class="h-sep">+</span><span class="h-genre"></span>';
        b.querySelector(".h-theme").textContent = h.theme;
        b.querySelector(".h-genre").textContent = h.genre.name;
        b.addEventListener("click", () => {
          state.theme = h.theme;
          state.genre = h.genre;
          render();
          updateHash();
        });
        li.appendChild(b);
        return li;
      })
    );
  }

  function pushHistory() {
    if (!state.theme || !state.genre) return;
    const last = state.history[0];
    if (last && last.theme === state.theme && last.genre.name === state.genre.name) return;
    state.history.unshift({ theme: state.theme, genre: state.genre });
    state.history = state.history.slice(0, 8);
    renderHistory();
  }

  function updateHash() {
    const params = new URLSearchParams({ t: state.theme, g: state.genre.name });
    history.replaceState(null, "", "#" + params.toString());
  }

  // ---------- Rolling ----------
  let animTimer = null;

  function nextTheme() {
    let t;
    do { t = randomTheme(state.mode); } while (t === state.theme);
    return t;
  }

  function nextGenre() {
    let g;
    do { g = pick(genres); } while (state.genre && g.name === state.genre.name);
    return g;
  }

  function roll(slots = { theme: true, genre: true }) {
    const doTheme = slots.theme && !state.locks.theme;
    const doGenre = slots.genre && !state.locks.genre;
    if (!doTheme && !doGenre) {
      toast("Both are locked. Unlock one to reroll.");
      return;
    }

    pushHistory();
    const finalTheme = doTheme ? nextTheme() : state.theme;
    const finalGenre = doGenre ? nextGenre() : state.genre;

    clearInterval(animTimer);
    const finish = () => {
      state.theme = finalTheme;
      state.genre = finalGenre;
      render();
      updateHash();
    };

    if (reduceMotion) return finish();

    let ticks = 0;
    const total = 12;
    if (doTheme) themeEl.classList.add("rolling");
    if (doGenre) genreEl.classList.add("rolling");
    animTimer = setInterval(() => {
      ticks++;
      if (doTheme) themeEl.textContent = randomTheme(state.mode);
      if (doGenre) {
        const g = pick(genres);
        genreEl.textContent = g.name;
        blurbEl.textContent = g.blurb;
      }
      if (ticks >= total) {
        clearInterval(animTimer);
        finish();
      }
    }, 45);
  }

  // ---------- Helpers ----------
  let toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1600);
  }

  async function copyText(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      toast(okMsg);
    } catch {
      window.prompt("Copy this:", text);
    }
  }

  function setMode(mode) {
    state.mode = mode;
    store.set("jamseed.mode", mode);
    renderMode();
    if (!state.locks.theme) roll({ theme: true, genre: false });
  }

  function toggleLock(slot) {
    state.locks[slot] = !state.locks[slot];
    renderLocks();
  }

  // ---------- Events ----------
  $("#rollBtn").addEventListener("click", () => roll());
  $("#copyBtn").addEventListener("click", () =>
    copyText(`Theme: ${state.theme}\nGenre: ${state.genre.name}`, "Prompt copied")
  );
  $("#shareBtn").addEventListener("click", () => {
    updateHash();
    copyText(location.href, "Link copied");
  });
  toggle.addEventListener("change", () => setMode(toggle.checked ? "phrases" : "words"));
  wordsLabel.addEventListener("click", () => state.mode !== "words" && setMode("words"));
  phrasesLabel.addEventListener("click", () => state.mode !== "phrases" && setMode("phrases"));
  document.querySelectorAll(".lock").forEach((btn) =>
    btn.addEventListener("click", () => toggleLock(btn.dataset.slot))
  );

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" && e.target.type === "text") return;
    const onButton = tag === "button";
    switch (e.key) {
      case " ":
      case "Enter":
        if (onButton) return; // let the focused button handle it
        e.preventDefault();
        roll();
        break;
      case "m": case "M":
        setMode(state.mode === "words" ? "phrases" : "words");
        break;
      case "t": case "T":
        toggleLock("theme");
        break;
      case "g": case "G":
        toggleLock("genre");
        break;
    }
  });

  // ---------- Init ----------
  $("#stats").textContent =
    `${words.length.toLocaleString()} words · ${phrases.length.toLocaleString()} hand-picked phrases · ` +
    `${generatedCount.toLocaleString()}+ generated phrase combos · ${genres.length} genres sized for a ~3-month build`;

  renderMode();
  renderLocks();

  // Restore a shared prompt from the URL, if any.
  const params = new URLSearchParams(location.hash.slice(1));
  const sharedTheme = params.get("t");
  const sharedGenre = genres.find((g) => g.name === params.get("g"));
  if (sharedTheme && sharedGenre) {
    state.theme = sharedTheme.slice(0, 120);
    state.genre = sharedGenre;
    render();
  } else {
    state.theme = randomTheme(state.mode);
    state.genre = pick(genres);
    render();
  }
})();
