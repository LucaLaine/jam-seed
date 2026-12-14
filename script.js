(() => {
  "use strict";

  // ---------- Data prep ----------
  const uniq = (arr) => [...new Set(arr.map((s) => s.trim()).filter(Boolean))];
  const splitPipe = (s) => uniq(s.split("|"));
  const splitWs = (s) => uniq(s.split(/\s+/));
  const titleCase = (w) => w.split("-").map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join("-");

  const words = splitWs(WORDS_RAW).map(titleCase);
  const phrases = uniq(PHRASES_RAW.split("\n"));

  // "# Category" lines set the category for the genre lines below them.
  const genres = [];
  {
    let category = "Other";
    const seen = new Set();
    for (const raw of GENRES.split("\n")) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith("#")) { category = line.slice(1).trim(); continue; }
      const [name, blurb = ""] = line.split("|");
      const n = name.trim();
      if (seen.has(n)) continue;
      seen.add(n);
      genres.push({ name: n, blurb: blurb.trim(), category });
    }
  }
  const categoryCount = new Set(genres.map((g) => g.category)).size;
  const findGenre = (name) => genres.find((g) => g.name === name);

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

  // A second genre for fusion: always from a different category than the first.
  function partnerFor(first) {
    let g;
    do { g = pick(genres); } while (g.category === first.category);
    return g;
  }

  // ---------- State ----------
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  const state = {
    mode: store.get("jamseed.mode") === "phrases" ? "phrases" : "words",
    fusion: store.get("jamseed.fusion") === "1",
    locks: { theme: false, genre: false },
    theme: "",
    genres: [], // one genre, or two when fusion is on
    history: [],
  };

  const genreText = (gs) => gs.map((g) => g.name).join(" × ");

  // ---------- DOM ----------
  const $ = (s) => document.querySelector(s);
  const themeEl = $("#themeValue");
  const genreEl = $("#genreValue");
  const blurbEl = $("#genreBlurb");
  const genre2El = $("#genre2Value");
  const blurb2El = $("#genre2Blurb");
  const fusionPart = $("#fusionPart");
  const genreCard = $("#genreCard");
  const genreLabel = $("#genreLabel");
  const phraseToggle = $("#phraseToggle");
  const fusionToggle = $("#fusionToggle");
  const wordsLabel = $("#wordsLabel");
  const phrasesLabel = $("#phrasesLabel");
  const fusionLabel = $("#fusionLabel");
  const historyList = $("#historyList");
  const historySection = $("#historySection");
  const toastEl = $("#toast");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showGenres(gs) {
    genreEl.textContent = gs[0].name;
    blurbEl.textContent = gs[0].blurb;
    const fused = gs.length > 1;
    fusionPart.hidden = !fused;
    genreCard.classList.toggle("fused", fused);
    genreLabel.textContent = fused ? "Genre fusion" : "Genre";
    if (fused) {
      genre2El.textContent = gs[1].name;
      blurb2El.textContent = gs[1].blurb;
    }
  }

  function render() {
    themeEl.textContent = state.theme;
    showGenres(state.genres);
    themeEl.classList.remove("rolling");
    genreEl.classList.remove("rolling");
    genre2El.classList.remove("rolling");
  }

  function renderModes() {
    phraseToggle.checked = state.mode === "phrases";
    wordsLabel.classList.toggle("active", state.mode === "words");
    phrasesLabel.classList.toggle("active", state.mode === "phrases");
    fusionToggle.checked = state.fusion;
    fusionLabel.classList.toggle("active", state.fusion);
  }

  function renderLocks() {
    document.querySelectorAll(".lock").forEach((btn) => {
      const on = state.locks[btn.dataset.slot];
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
        b.querySelector(".h-genre").textContent = genreText(h.genres);
        b.addEventListener("click", () => {
          state.theme = h.theme;
          state.genres = h.genres;
          if (state.fusion !== h.genres.length > 1) {
            state.fusion = h.genres.length > 1;
            renderModes();
          }
          render();
          updateHash();
        });
        li.appendChild(b);
        return li;
      })
    );
  }

  function pushHistory() {
    if (!state.theme || !state.genres.length) return;
    const last = state.history[0];
    if (last && last.theme === state.theme && genreText(last.genres) === genreText(state.genres)) return;
    state.history.unshift({ theme: state.theme, genres: state.genres });
    state.history = state.history.slice(0, 8);
    renderHistory();
  }

  function updateHash() {
    const params = new URLSearchParams({ t: state.theme, g: state.genres[0].name });
    if (state.genres[1]) params.set("g2", state.genres[1].name);
    history.replaceState(null, "", "#" + params.toString());
  }

  // ---------- Rolling ----------
  let animTimer = null;

  function nextTheme() {
    let t;
    do { t = randomTheme(state.mode); } while (t === state.theme);
    return t;
  }

  function randomGenres() {
    const first = pick(genres);
    return state.fusion ? [first, partnerFor(first)] : [first];
  }

  function nextGenres() {
    const current = genreText(state.genres);
    let gs;
    do { gs = randomGenres(); } while (genreText(gs) === current);
    return gs;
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
    const finalGenres = doGenre ? nextGenres() : state.genres;

    clearInterval(animTimer);
    const finish = () => {
      state.theme = finalTheme;
      state.genres = finalGenres;
      render();
      updateHash();
    };

    if (reduceMotion) return finish();

    let ticks = 0;
    const total = 12;
    if (doTheme) themeEl.classList.add("rolling");
    if (doGenre) {
      genreEl.classList.add("rolling");
      genre2El.classList.add("rolling");
    }
    animTimer = setInterval(() => {
      ticks++;
      if (doTheme) themeEl.textContent = randomTheme(state.mode);
      if (doGenre) showGenres(randomGenres());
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
    renderModes();
    if (!state.locks.theme) roll({ theme: true, genre: false });
  }

  // Turning fusion on keeps the current genre and adds a partner; turning it off drops the partner.
  function setFusion(on) {
    clearInterval(animTimer);
    state.fusion = on;
    store.set("jamseed.fusion", on ? "1" : "0");
    renderModes();
    const first = state.genres[0];
    state.genres = on ? [first, partnerFor(first)] : [first];
    render();
    updateHash();
  }

  function toggleLock(slot) {
    state.locks[slot] = !state.locks[slot];
    renderLocks();
  }

  // ---------- Events ----------
  $("#rollBtn").addEventListener("click", () => roll());
  $("#copyBtn").addEventListener("click", () => {
    const label = state.genres.length > 1 ? "Genre fusion" : "Genre";
    copyText(`Theme: ${state.theme}\n${label}: ${genreText(state.genres)}`, "Prompt copied");
  });
  $("#shareBtn").addEventListener("click", () => {
    updateHash();
    copyText(location.href, "Link copied");
  });
  phraseToggle.addEventListener("change", () => setMode(phraseToggle.checked ? "phrases" : "words"));
  fusionToggle.addEventListener("change", () => setFusion(fusionToggle.checked));
  wordsLabel.addEventListener("click", () => state.mode !== "words" && setMode("words"));
  phrasesLabel.addEventListener("click", () => state.mode !== "phrases" && setMode("phrases"));
  fusionLabel.addEventListener("click", () => setFusion(!state.fusion));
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
      case "f": case "F":
        setFusion(!state.fusion);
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
    `${generatedCount.toLocaleString()}+ generated phrase combos · ` +
    `${genres.length} genres in ${categoryCount} families, sized for a ~3-month build`;

  // Restore a shared prompt from the URL, if any.
  const params = new URLSearchParams(location.hash.slice(1));
  const sharedTheme = params.get("t");
  const sharedGenre = findGenre(params.get("g"));
  const sharedGenre2 = findGenre(params.get("g2"));
  if (sharedTheme && sharedGenre) {
    state.theme = sharedTheme.slice(0, 120);
    state.genres = sharedGenre2 ? [sharedGenre, sharedGenre2] : [sharedGenre];
    state.fusion = Boolean(sharedGenre2);
  } else {
    state.theme = randomTheme(state.mode);
    state.genres = randomGenres();
  }

  renderModes();
  renderLocks();
  render();
})();
