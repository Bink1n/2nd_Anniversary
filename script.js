/* =========================================================
   EDIT YOUR 12 MONTHS HERE
   1. Put photos in: images/month-01/ ... images/month-12/
   2. Change each title, date, letter, and photo captions.
   3. Add or remove lines in "photos" (1 to 4 looks best).
      File names are case-sensitive once hosted online.
   ========================================================= */
const photo = (month, n, caption) => ({
  src: `images/month-${String(month).padStart(2, "0")}/photo-${n}.jpg`,
  caption
});

const MONTHS = [
  {
    title: "Year Two Begins", date: "January",
    letter: "My love, this is where our second year began. I was so happy to start it with you.",
    photos: [photo(1, 1, "Our first photo"), photo(1, 2, "That smile")]
  },
  {
    title: "Still Choosing You", date: "February",
    letter: "Every conversation made me want one more.",
    photos: [photo(2, 1, "Just us")]
  },
  {
    title: "Little Adventures", date: "March",
    letter: "Anywhere is a good place when you are there.",
    photos: [photo(3, 1, "Out and about"), photo(3, 2, "Food trip"), photo(3, 3, "Going home")]
  },
  {
    title: "Still Sweet", date: "April",
    letter: "You turn ordinary days into my favorite ones.",
    photos: [photo(4, 1, "Sweet moment"), photo(4, 2, "Laughing together")]
  },
  {
    title: "My Safe Place", date: "May",
    letter: "With you, I can simply be myself.",
    photos: [photo(5, 1, "Home is you")]
  },
  {
    title: "Halfway Through Year Two", date: "June",
    letter: "Six months, and I would choose you all over again.",
    photos: [photo(6, 1, "Six months"), photo(6, 2, "Celebrating"), photo(6, 3, "Us"), photo(6, 4, "Always")]
  },
  {
    title: "Growing Together", date: "July",
    letter: "We are learning each other, patiently and honestly.",
    photos: [photo(7, 1, "Side by side"), photo(7, 2, "Proud of us")]
  },
  {
    title: "Through the Rain", date: "August",
    letter: "Thank you for staying, even on the hard days.",
    photos: [photo(8, 1, "Still here")]
  },
  {
    title: "Favorite Person", date: "September",
    letter: "You are the first one I want to tell everything to.",
    photos: [photo(9, 1, "My person"), photo(9, 2, "Candid"), photo(9, 3, "Favorite view")]
  },
  {
    title: "Little Things", date: "October",
    letter: "Your messages, your care, your laugh. I notice all of it.",
    photos: [photo(10, 1, "Little things"), photo(10, 2, "Happy day")]
  },
  {
    title: "Almost Two Years", date: "November",
    letter: "Look how far we have come, love.",
    photos: [photo(11, 1, "Nearly there")]
  },
  {
    title: "Two Whole Years", date: "December",
    letter: "Twelve months of you, and I am still so thankful.",
    photos: [photo(12, 1, "Two years"), photo(12, 2, "Forever next")]
  }
];

const INTRO = { title: "For You, My Baby", text: "Twelve months, one page each.\nTurn the page and remember them with me." };
const FINAL = { title: "Happy 2nd Anniversary", text: "Thank you for every day of these two years.\nI love you, and I can't wait for our next chapter.\n\nForever yours" };

/* ================= Album logic ================= */
(() => {
  const root = document.getElementById("love-album");
  const $ = selector => root.querySelector(selector);
  const book = $(".book"), left = $(".side.left"), right = $(".side.right"), cover = $(".cover");
  const openBtn = $(".open-btn"), prevBtn = $(".prev-btn"), nextBtn = $(".next-btn");
  const closeBtn = $(".close-btn"), counter = $(".counter");
  const mobile = window.matchMedia("(max-width: 760px)");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const FINAL_AT = MONTHS.length + 1;         // intro, months, final message,
  const BONUS_AT = MONTHS.length + 2;         // then the 2027 bonus page
  const TOTAL = BONUS_AT + 1;

  // ONE source of truth: `index` is the page (desktop: left page of the spread)
  // that is shown, or is being turned to. The counter is always drawn from it.
  let index = 0, isOpen = false, busy = false, relayoutLater = false;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function figure({ src, caption, date }) {
    const fig = el("figure");
    const img = el("img");
    img.alt = caption || "Our photo";
    img.decoding = "async";
    img.onerror = () => img.replaceWith(el("div", "missing", `\u2665 Add ${src}`));
    img.src = src;
    if (img.decode) img.decode().catch(() => {});   // decode early so it never flashes blank
    fig.append(img, el("figcaption", "", [caption, date].filter(Boolean).join(", ")));
    return fig;
  }

  /* ---------- Bonus page: Our Lucky Colors for 2027 ---------- */
  // Edit the colors and their symbolic meanings here
  const LUCKY = [
    { name: "Red", hex: "#B52D43", meaning: "love, courage, confidence, and good fortune" },
    { name: "Purple", hex: "#79518E", meaning: "wisdom, creativity, and prosperity" },
    { name: "Orange", hex: "#E98A46", meaning: "warmth, happiness, and new opportunities" },
    { name: "Gold", hex: "#D7AD55", meaning: "abundance, success, and blessings" }
  ];
  let chosen = -1;                              // remembered while you turn pages

  function buildLucky(single, i) {
    const node = el("article", "page lucky " + (single || i % 2 ? "is-right" : "is-left"));
    const inner = el("div", "page-inner");
    const palette = el("div", "lucky-palette");
    const grid = el("div", "swatches");
    const detail = el("p", "lucky-detail");
    detail.setAttribute("aria-live", "polite");

    function choose(n) {
      chosen = n;
      buttons.forEach((b, k) => b.setAttribute("aria-pressed", String(k === n)));
      detail.textContent = n < 0 ? "Tap a color to see its meaning \u2661"
        : `${LUCKY[n].name} \u2661 symbolizes ${LUCKY[n].meaning}.`;
    }
    const buttons = LUCKY.map((c, n) => {
      const button = el("button", "swatch");
      button.type = "button";
      button.style.setProperty("--c", c.hex);
      button.append(el("span", "dot"), el("span", "name", c.name));
      button.addEventListener("click", () => {
        choose(n);
        if (!calm.matches) {
          button.firstChild.animate([{ scale: 1 }, { scale: 1.18 }, { scale: 1 }], 350);
          detail.animate([{ opacity: 0 }, { opacity: 1 }], 350);
        }
      });
      return button;
    });
    grid.append(...buttons);
    palette.append(grid, detail);
    palette.addEventListener("click", e => e.stopPropagation());  // picking a color never turns the page

    inner.append(
      el("h2", "", "Our Lucky Colors for 2027 \u2661"),
      el("p", "lucky-sub", "A new year, a new chapter, and another year of making memories together."),
      palette,
      el("p", "lucky-note", "Traditional, symbolic associations only, not a prediction."),
      el("p", "lucky-closing", "Whatever color brings us luck in 2027, my favorite part of every year will always be spending it with you."),
      el("p", "lucky-footer", "Still choosing you, every year. \u2661"));
    node.append(inner);
    choose(chosen);
    return node;
  }

  function build(i, single) {
    if (i >= TOTAL) {                           // inside back cover beside the bonus page
      const end = el("article", "page endpaper is-right");
      end.append(el("span", "", "\u2661"));
      return end;
    }
    if (i === BONUS_AT) return buildLucky(single, i);
    const node = el("article", "page " + (single || i % 2 ? "is-right" : "is-left"));
    const inner = el("div", "page-inner");
    node.append(inner);

    if (i === 0 || i === FINAL_AT) {
      const data = i === 0 ? INTRO : FINAL;
      node.classList.add("special");
      inner.append(el("div", "ornament", "\u2740\u2665\u2740"), el("h2", "", data.title), el("p", "letter", data.text));
    } else {
      const m = MONTHS[i - 1];
      const photos = el("div", `photos count-${m.photos.length}`);
      photos.append(...m.photos.map(figure));
      inner.append(el("h2", "", m.title), el("p", "date", `Month ${i}: ${m.date}`),
        photos, el("p", "letter", m.letter), el("div", "ornament", "\u2665"));
    }
    return node;
  }

  // Each page is built ONCE and then only moved around. Rebuilding pages after
  // every turn made the photos reload and flash blank.
  const cache = new Map();
  let cacheMode = null;
  function page(i) {
    if (cacheMode !== mobile.matches) { cache.clear(); cacheMode = mobile.matches; }
    if (!cache.has(i)) cache.set(i, build(i, mobile.matches));
    return cache.get(i);
  }
  function warmUp() {                           // load the pages around the current one
    for (let i = index - 2; i <= index + 3; i++) if (i >= 0 && i < TOTAL) page(i);
  }

  // Puts the pages for `index` on the book (does not rebuild them)
  function place() {
    if (mobile.matches) {
      left.replaceChildren();
      right.replaceChildren(page(index));
    } else {
      index -= index % 2;
      left.replaceChildren(page(index));
      right.replaceChildren(page(index + 1));
    }
  }

  function updateControls() {
    const step = mobile.matches ? 1 : 2;
    prevBtn.disabled = busy || index <= 0;
    nextBtn.disabled = busy || index + step >= TOTAL;
    closeBtn.disabled = busy;
    const last = Math.min(index + step, TOTAL);
    const shown = step === 1 || index + 1 === last ? last : `${index + 1}\u2013${last}`;
    counter.textContent = `Page ${shown} of ${TOTAL}`;
  }

  function render() { place(); updateControls(); warmUp(); }

  function animate(node, frames, duration) {
    return node.animate(frames, {
      duration: calm.matches ? 1 : duration,
      easing: "cubic-bezier(.3,.6,.3,1)",
      fill: "forwards"
    }).finished;
  }

  /* ---------- Page turning ---------- */
  // progress 0 = page not turned, 1 = page fully turned
  function beginTurn(direction) {
    const single = mobile.matches;
    const target = index + direction * (single ? 1 : 2);
    if (!isOpen || busy || target < 0 || target >= TOTAL) return null;
    busy = true;
    updateControls();

    const forward = direction > 0;
    const leaf = el("div", "leaf" + (forward ? "" : " backward"));
    const front = el("div", "face front");
    const back = el("div", "face back");
    leaf.append(front, back);
    let from = 0, to = forward ? (single ? -90 : -180) : 180;

    if (single) {
      front.append(page(forward ? index : target));
      back.append(el("article", "page is-left"));
      if (forward) right.replaceChildren(page(target));
      else { from = -90; to = 0; }
    } else if (forward) {
      front.append(page(index + 1));
      back.append(page(target));
      right.replaceChildren(page(target + 1));
    } else {
      front.append(page(index));
      back.append(page(target + 1));
      left.replaceChildren(page(target));
    }
    const flip = { leaf, target, progress: 0,
      angle: p => `rotateY(${from + (to - from) * p}deg)` };
    setProgress(flip, 0);
    book.append(leaf);
    return flip;
  }

  function setProgress(flip, p) {
    flip.progress = p;
    flip.leaf.style.transform = flip.angle(p);
    flip.leaf.style.setProperty("--shade", Math.sin(p * Math.PI) * 0.25);
  }

  // Finishes the turn (complete) or lets the page fall back (not complete)
  async function endTurn(flip, complete) {
    const goal = complete ? 1 : 0;
    if (complete) { index = flip.target; updateControls(); }   // counter follows immediately
    try {
      await animate(flip.leaf,
        [{ transform: flip.angle(flip.progress) }, { transform: flip.angle(goal) }],
        Math.max(220, 800 * Math.abs(goal - flip.progress)));
    } catch (error) { /* animation was cancelled: still clean up below */ }
    finally {
      place();                 // move the cached pages to their final places
      flip.leaf.remove();
      busy = false;
      if (relayoutLater) { relayoutLater = false; render(); } else { updateControls(); warmUp(); }
    }
  }

  function turn(direction) {
    const flip = beginTurn(direction);
    if (flip) endTurn(flip, true);
  }

  /* ---------- Cover ---------- */
  const coverShut = { transform: "rotateY(0deg)", opacity: 1 };
  const coverOpen = () => mobile.matches
    ? { transform: "rotateY(-105deg)", opacity: 0 }
    : { transform: "rotateY(-180deg)", opacity: 1 };

  async function openAlbum() {
    if (busy || isOpen) return;
    busy = true;
    index = 0;
    render();
    root.classList.remove("closed");
    root.classList.add("moving");
    try { await animate(cover, [coverShut, coverOpen()], 1200); } catch (error) {}
    cover.classList.add("gone");
    root.classList.remove("moving");
    isOpen = true;
    busy = false;
    updateControls();
    nextBtn.focus({ preventScroll: true });
  }

  async function closeAlbum() {
    if (busy || !isOpen) return;
    busy = true;
    updateControls();
    cover.classList.remove("gone");
    root.classList.add("moving");
    const closing = animate(cover, [coverOpen(), coverShut], 1100);
    book.style.transform = mobile.matches ? "" : "translateX(-25%)";
    try { await closing; } catch (error) {}
    root.classList.add("closed");
    root.classList.remove("moving");
    book.style.transform = "";
    cover.getAnimations().forEach(a => a.cancel());
    isOpen = false;
    busy = false;
    openBtn.focus({ preventScroll: true });
  }

  openBtn.addEventListener("click", openAlbum);
  closeBtn.addEventListener("click", closeAlbum);
  nextBtn.addEventListener("click", () => turn(1));
  prevBtn.addEventListener("click", () => turn(-1));

  document.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") turn(1);
    if (e.key === "ArrowLeft") turn(-1);
  });

  /* ---------- Swipe: the page follows your finger ---------- */
  let drag = null;
  book.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" || !e.isPrimary || !isOpen || busy) return;
    drag = { x: e.clientX, y: e.clientY, time: e.timeStamp, flip: null, direction: 0 };
  });
  window.addEventListener("pointermove", e => {
    if (!drag || !e.isPrimary) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.flip) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
      drag.direction = dx < 0 ? 1 : -1;
      drag.flip = beginTurn(drag.direction);
      if (!drag.flip) { drag = null; return; }
    }
    const width = right.offsetWidth;
    setProgress(drag.flip, Math.min(1, Math.max(0, -dx * drag.direction / width)));
  });
  function release(e) {
    if (!drag || !e.isPrimary) return;
    const { flip, x, time, direction } = drag;
    drag = null;
    if (!flip) return;
    const moved = (x - e.clientX) * direction;
    const flick = moved > 30 && e.timeStamp - time < 300;
    endTurn(flip, e.type === "pointerup" && (flick || flip.progress > 0.35));
  }
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);

  // If the browser takes the touch away (call, app switch), let go of the page
  function dropDrag() {
    if (!drag) return;
    const { flip } = drag;
    drag = null;
    if (flip) endTurn(flip, false);
  }
  window.addEventListener("blur", dropDrag);
  document.addEventListener("visibilitychange", () => { if (document.hidden) dropDrag(); });

  // Phone rotated or window resized: re-lay out, but never in the middle of a turn
  mobile.addEventListener("change", () => {
    if (!isOpen) return;
    if (busy) relayoutLater = true; else render();
  });

  // A few gentle floating hearts
  for (let i = 0; i < 10; i++) {
    const heart = el("span", "", "\u2665");
    heart.style.cssText = `left:${i * 10 + 3}%;font-size:${12 + (i % 4) * 5}px;` +
      `animation-duration:${11 + (i % 5) * 2}s;animation-delay:${-i * 1.7}s`;
    $(".hearts").append(heart);
  }
  render();
})();

/* ===== Tap to turn (no buttons) ===== */
(() => {
  const root = document.getElementById("love-album");
  const find = s => root.querySelector(s);
  const book = find(".book"), prev = find(".prev-btn"), next = find(".next-btn"), close = find(".close-btn");
  let x = 0, y = 0;
  book.addEventListener("pointerdown", e => { x = e.clientX; y = e.clientY; });
  book.addEventListener("click", e => {
    if (root.classList.contains("closed") || e.target.closest(".cover")) return;
    if (Math.hypot(e.clientX - x, e.clientY - y) > 10) return;   // that was a swipe
    if (close.disabled) return;                                   // still turning
    const box = book.getBoundingClientRect();
    const button = e.clientX > box.left + box.width / 2 ? next : prev;
    // left side of the first page, or right side of the last page: back to the cover
    (button.disabled ? close : button).click();
  });
})();
