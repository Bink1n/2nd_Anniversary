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
    letter: "My baby, this is where our second year began. I was so happy to start it with you.",
    photos: [photo(1, 2, "Our first photo"), photo(1, 1, "That smile")]
  },
  {
    title: "Still Choosing You", date: "February",
    letter: "Every conversation still makes me want one more..🦖",
    photos: [photo(2, 1, "Mad, but make it cute 🥰")]
  },
  {
    title: "Little Adventures", date: "March",
    letter: "Anywhere is a good place when you are there.🥰",
    photos: [photo(3, 1, "Partners in kakulitan"), photo(3, 2, "Happy tummy, happy us"), photo(3, 3, "Pagod pero magkasama")]
  },
  {
    title: "Still Sweet", date: "April",
    letter: "You turn ordinary days into my favorite ones.😍",
    photos: [photo(4, 1, "Pout muna bago smile"), photo(4, 2, "Dito ka lang ")]
  },
  {
    title: "My Safe Place", date: "May",
    letter: "With you, I can simply be myself.❤️❤️❤️",
    photos: [photo(5, 1, "✨Home is you✨")]
  },
  {
    title: "Halfway Through Year Two", date: "June",
    letter: "Six months, and I would choose you all over again.",
    photos: [photo(6, 1, "✨Six months"), photo(6, 2, "Celebrating✨"), photo(6, 4, "🦖Us"), photo(6, 3, "Always🦖")]
  },
  {
    title: "Growing Together", date: "July",
    letter: "We are learning each other, patiently and honestly.",
    photos: [photo(7, 1, "Side by side"), photo(7, 2, "Proud of us")]
  },
  {
    title: "Through the Rain", date: "August",
    letter: "Thank you for staying, even on the hard days.🥺🥺🥺",
    photos: [photo(8, 1, "Still here")]
  },
  {
    title: "Favorite Person", date: "September",
    letter: "You are the first one I want to tell everything to.",
    photos: [photo(9, 1, "My person"), photo(9, 2, "cafe☕"), photo(9, 3, "Jeep na")]
  },
  {
    title: "Little Things", date: "October",
    letter: "Your messages, your care, your laugh. I notice all of it.",
    photos: [photo(10, 1, "Little things"), photo(10, 2, "Happy date🥰")]
  },
  {
    title: "Almost Two Years", date: "November",
    letter: "Look how far we have come, Baby.",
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

/* ===== YOUR MESSAGE PAGE (page 14) =====
   Type between the two backtick marks. Press Enter for a new line. */
const MESSAGE = {
  title: "Message",
  text: `HAPPY 2ND ANNIVERSARY!
         Baby kooooo,
         Gusto ko malaman mo na sobrang mahal na mahal kita.
         Thank you for being my partner, my best friend, and my everything.
         Salamat sa laging pag unaawa na kahit palagi tayong may hindi pag kakaintindihan,
         Na nadadaan naman natin sa pag uusap sadyang may mga bagay lang talaga tayong hindi pag kakaunawaan minsan,
         Pero kahit ganon naayos naman natin at nagkakaintindihan tayo sa huli.
         Pasensya na kung minsan ay nagiging mainitin ako at hindi ko alam kung paano i express ang nararamdaman ko,
         Pero gusto ko malaman mo na kahit ganon, mahal na mahal kita at hindi kita iiwan.
         Hinding hindi kita iiwan o ipag papalit kahit kanino baby tandaan mo yan, ikaw lang pinaka maganda para sakin baby ko.
         Sa mga panahong wala ako sa tabi mo sana almo mo kung gano kita kamahal at ka importante para sakin kahit na minsan naiisip mo na hindi ka importante sakin
         sa mga panahon na na lulungkot tandaan mo nandito lang ako palagi para sayo baby, mahal na mahal kita sobra,
         Tandaan mo baby walang papantay sayo, sa mga panahon na hindi ko napaparamdam sayo yung pag mamahal ko sayo tandaan mo baby mahal na mahal kita,
         Ikaw lang nag papasaya sakin, ikaw lang ang nagpapangiti sakin, ikaw lang ang nagpaparamdam sakin na kamahal mahal ako.
         Bawat araw na mag kasama tayo ay sobrang saya ko at nakilala kita mahal na mahal kita palagi baby,
         Sabawat araw na dumarating araw araw kitang pipiliin at mamahalin pang habang buhay.
        I LOVE YOU ALWAYS BABYYYYYYY KOOOOOOOOOOOO😘😘😘 HAPPY NEW YEAR AND 2nd ANNIVERSARY PO ULIT BABY KOOOOOOOOOOO😘🥰🥳`
};

/* ================= Album logic ================= */
(() => {
  const root = document.getElementById("love-album");
  const $ = selector => root.querySelector(selector);
  const book = $(".book"), left = $(".side.left"), right = $(".side.right"), cover = $(".cover");
  const openBtn = $(".open-btn"), prevBtn = $(".prev-btn"), nextBtn = $(".next-btn");
  const closeBtn = $(".close-btn"), counter = $(".counter");
  const mobile = window.matchMedia("(max-width: 760px)");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const TOTAL = MONTHS.length + 3;            // intro + months + your message + final
  const MESSAGE_AT = MONTHS.length + 1, FINAL_AT = TOTAL - 1;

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

  function build(i, single) {
    if (i >= TOTAL) {                           // blank page beside the last page (desktop)
      const end = el("article", "page endpaper is-right");
      end.append(el("span", "", "\u2661"));
      return end;
    }
    const node = el("article", "page " + (single || i % 2 ? "is-right" : "is-left"));
    node.dataset.tone = i % 4;
    const inner = el("div", "page-inner");
    node.append(inner);

    if (i === 0 || i === MESSAGE_AT || i === FINAL_AT) {
      const data = i === 0 ? INTRO : i === FINAL_AT ? FINAL : MESSAGE;
      node.classList.add("special");
      inner.append(el("div", "ornament", "\u2740\u2665\u2740"), el("h2", "", data.title), el("p", "letter", data.text));
    } else {
      const m = MONTHS[i - 1];
      const photos = el("div", `photos count-${m.photos.length}`);
      photos.append(...m.photos.map(figure));
      inner.append(el("h2", "", m.title), el("p", "date", m.date),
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

  /* ---------- Which side of a sheet is showing ---------- */
  // Front up to 90 degrees, back after that. Set explicitly, so a mirrored
  // front can never show even if a browser ignores backface-visibility.
  const showsFront = degrees => Math.abs(degrees) <= 90;
  function paintFaces(front, back, degrees) {
    front.style.opacity = showsFront(degrees) ? 1 : 0;
    back.style.opacity = showsFront(degrees) ? 0 : 1;
  }
  function swapFaces(front, back, fromDeg, toDeg, duration) {
    const first = showsFront(fromDeg);
    if (first === showsFront(toDeg)) return paintFaces(front, back, toDeg);
    const at = (90 - Math.abs(fromDeg)) / (Math.abs(toDeg) - Math.abs(fromDeg));
    [[front, first], [back, !first]].forEach(([face, on]) => animate(face,
      [{ opacity: +on }, { opacity: +on, offset: at }, { opacity: +!on, offset: at }, { opacity: +!on }],
      duration).catch(() => {}));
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
    const flip = { leaf, front, back, target, progress: 0,
      deg: p => from + (to - from) * p,
      angle: p => `translateZ(1px) rotateY(${from + (to - from) * p}deg)` };
    setProgress(flip, 0);
    book.append(leaf);
    return flip;
  }

  function setProgress(flip, p) {
    flip.progress = p;
    flip.leaf.style.transform = flip.angle(p);
    paintFaces(flip.front, flip.back, flip.deg(p));
    flip.leaf.style.setProperty("--shade", Math.sin(p * Math.PI) * 0.25);
  }

  // Finishes the turn (complete) or lets the page fall back (not complete)
  async function endTurn(flip, complete) {
    const goal = complete ? 1 : 0;
    if (complete) { index = flip.target; updateControls(); }   // counter follows immediately
    try {
      const duration = Math.max(220, 800 * Math.abs(goal - flip.progress));
      swapFaces(flip.front, flip.back, flip.deg(flip.progress), flip.deg(goal), duration);
      await animate(flip.leaf,
        [{ transform: flip.angle(flip.progress) }, { transform: flip.angle(goal) }], duration);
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
  const coverFront = $(".cover-front"), coverBack = $(".cover-back");
  const backMark = coverBack.textContent;

  function liftCover(opening, duration) {
    const open = mobile.matches ? -90 : -180;
    const from = opening ? 0 : open, to = opening ? open : 0;
    swapFaces(coverFront, coverBack, from, to, duration);
    return animate(cover, [from, to].map(d => ({ transform: `translateZ(2px) rotateY(${d}deg)` })), duration);
  }
  // Desktop: the inside of the cover IS the left page, so it travels with the cover
  function carryPage() {
    if (mobile.matches) return;
    coverBack.classList.add("has-page");
    coverBack.replaceChildren(page(index));
  }
  function dropPage() {
    coverBack.classList.remove("has-page");
    coverBack.textContent = backMark;
  }
  function resetCover() {
    cover.getAnimations({ subtree: true }).forEach(a => a.cancel());
    coverFront.style.opacity = coverBack.style.opacity = "";
  }

  async function openAlbum() {
    if (busy || isOpen) return;
    busy = true;
    index = 0;
    render();
    resetCover();
    carryPage();
    root.classList.add("moving");
    root.classList.remove("closed");
    try { await liftCover(true, 1200); } catch (error) {}
    place();                                   // the page stays exactly where it landed
    dropPage();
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
    resetCover();
    carryPage();
    root.classList.add("moving");
    const closing = liftCover(false, 1100);
    cover.classList.remove("gone");
    book.style.transform = mobile.matches ? "" : "translateX(-25%)";
    try { await closing; } catch (error) {}
    root.classList.add("closed");
    root.classList.remove("moving");
    book.style.transform = "";
    resetCover();
    dropPage();
    place();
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
    if (e.button !== 0 || !e.isPrimary || !isOpen || busy) return;
    drag = { x: e.clientX, y: e.clientY, time: e.timeStamp, flip: null, direction: 0 };
  });
  window.addEventListener("pointermove", e => {
    if (!drag || !e.isPrimary) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.flip) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
      drag.direction = dx < 0 ? 1 : -1;
      const target = index + drag.direction * (mobile.matches ? 1 : 2); if (target < 0 || target >= TOTAL) { if (Math.abs(dx) > 60) { drag = null; closeAlbum(); } return; }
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



/* ===== Finger scrolling for long pages ===== */
(() => {
  const book = document.querySelector("#love-album .book");
  let box = null, startX = 0, startY = 0, startTop = 0, axis = "";
  book.addEventListener("touchstart", e => {
    box = e.target.closest(".page-inner");
    if (!box || box.scrollHeight <= box.clientHeight + 4) { box = null; return; }
    startX = e.touches[0].clientX; startY = e.touches[0].clientY;
    startTop = box.scrollTop; axis = "";
  }, { passive: true });
  book.addEventListener("touchmove", e => {
    if (!box || e.touches.length > 1) return;
    const dx = e.touches[0].clientX - startX, dy = e.touches[0].clientY - startY;
    if (!axis && Math.hypot(dx, dy) > 8) axis = Math.abs(dy) > Math.abs(dx) ? "y" : "x";
    if (axis !== "x" && e.cancelable) e.preventDefault();
    if (axis === "y") box.scrollTop = startTop - dy;      // sideways stays a page swipe
  }, { passive: false });
})();

/* ===== Our song button on the December page ===== */
(() => {
  const album = document.getElementById("love-album");
  const book = album.querySelector(".book");
  // month number, Spotify track id, and the card text. Add a line for more songs.
  const SONGS = [
    [1, "7oMCyUv2mpT7Q4FWHnX2hZ", "Tahanan \u00B7 Adie"],
    [4, "1EzrEOXmMH3G43AXT1y7pA", "I'm Yours \u00B7 Jason Mraz"],
    [7, "1UPB5rYJ0bzn6mNSoAHrZC", "You'll Be in My Heart \u00B7 NIKI"],
    [10, "7vWHppvllFJXdXf0xplZum", "Your Universe \u00B7 Rico Blanco"],
    [12, "6lanRgr6wXibZr8KgzXxBl", "a thousand years \u00B7 Christina Perri"]
  ];
  let wasOpen = false, lastUsed = null;
  const songs = SONGS.map(([month, id, label]) => {
    const slot = document.createElement("div");
    slot.className = "song-slot";
    slot.textContent = `\u266A ${label}`;
    const player = document.createElement("iframe");
    player.className = "song-embed";
    player.title = label;
    player.allow = "autoplay; clipboard-write; encrypted-media";
    const song = { month, slot, player, ready: false, src: `https://open.spotify.com/embed/track/${id}` };
    player.addEventListener("load", () => { if (!player.src) return; song.ready = true; line(); });
    album.append(player);
    return song;
  });
  const reset = song => { if (song.player.src) { song.ready = false; song.player.src = song.src; } };
  const counter = album.querySelector(".counter");
  function warm() {
    const page = parseInt(counter.textContent.replace(/^\D+/, ""), 10) || 1;
    for (const s of songs) if (!s.player.src && Math.abs(s.month + 1 - page) <= 3) s.player.src = s.src;
  }
  new MutationObserver(warm).observe(counter, { childList: true, characterData: true, subtree: true });
  warm();
  function line() {
    const still = !album.matches(".closed, .moving") && !book.querySelector(".leaf");
    for (const { slot, player, ready } of songs) {
      const inner = slot.closest(".side") && slot.parentElement;
      let show = ready && inner && still;
      if (show) {
        const s = slot.getBoundingClientRect(), i = inner.getBoundingClientRect(), a = album.getBoundingClientRect();
        show = s.top >= i.top - 2 && s.bottom <= i.bottom + 2;
        Object.assign(player.style, { left: `${s.left - a.left}px`, top: `${s.top - a.top}px`, width: `${s.width}px` });
      }
      player.classList.toggle("shown", Boolean(show));
    }
  }
  new MutationObserver(() => {
    for (const { month, slot } of songs) {
      if (slot.isConnected) continue;
      for (const title of album.querySelectorAll(".book h2")) {
        if (title.textContent === MONTHS[month - 1].title) title.parentElement.append(slot);
      }
    }
    line();
  }).observe(book, { childList: true, subtree: true });
  new MutationObserver(() => {
    const closed = album.classList.contains("closed");
    if (closed && wasOpen) { songs.forEach(reset); lastUsed = null; }
    wasOpen = !closed;
    line();
  }).observe(album, { attributes: true, attributeFilter: ["class"] });
  setInterval(() => {
    const now = songs.find(s => s.player === document.activeElement);
    if (!now || now === lastUsed) return;
    if (lastUsed) reset(lastUsed);
    lastUsed = now;
  }, 400);
  window.addEventListener("resize", line);
  book.addEventListener("scroll", line, true);
})();
