(() => {
  const C = window.CONTENT;
  const $ = (id) => document.getElementById(id);
  const letter = $("letter");
  const stack = $("stack");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Stationery for each day: paper, ink, red pen, tape
  const PAPER = [
    ["#ffcfde", "#2233a8", "#d11a3c", "#ff8fb0"],
    ["#ffe27a", "#2233a8", "#d11a3c", "#ffb347"],
    ["#c9e4ff", "#2233a8", "#d11a3c", "#86bfff"],
    ["#c8eec4", "#1d3b96", "#c5163a", "#7fd08a"],
    ["#ffcaa6", "#2a2c94", "#bf1236", "#ff9a5c"],
    ["#dccdff", "#2a2c94", "#c5163a", "#b096ff"],
    ["#2b3192", "#ffffff", "#ffb0c5", "#ff9db8"],
  ];
  const TILT = [-3, 2.5, -2, 3.5, -4, 2, -2.5];

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function sheet(cls, bg, ink) {
    const p = el("section", `page swiper-slide ${cls}`);
    p.style.setProperty("--bg", bg);
    p.style.setProperty("--ink", ink);
    return p;
  }

  // Videos wait until she turns the first page, then download in order.
  // A page opened before its video has arrived streams it directly.
  const clips = {};
  let clipsAsked = false;
  async function loadClips() {
    if (clipsAsked) return;
    clipsAsked = true;
    for (const { video } of C.days) {
      if (!video) continue;
      try {
        const res = await fetch(C.media + video);
        if (res.ok) clips[video] = URL.createObjectURL(await res.blob());
      } catch { /* the page streams it instead */ }
    }
  }

  // Every card exists from the start, so media addresses wait in data-* until wanted
  function shot(day) {
    const box = el("div", "shot");
    const emoji = () => el("span", "", day.emoji);
    if (day.ratio) box.style.aspectRatio = day.ratio;
    if (day.video) {
      const v = el("video");
      // Phones only autoplay video that is silent and inline
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute("muted", "");
      v.setAttribute("playsinline", "");
      v.preload = "none";
      v.dataset.poster = C.media + day.photo;
      v.dataset.clip = day.video;
      box.append(v);
    } else if (day.photo) {
      const img = el("img");
      img.dataset.src = C.media + day.photo;
      img.alt = day.caption || "Photo from the day";
      img.draggable = false;
      img.onerror = () => img.replaceWith(emoji());
      box.append(img);
    } else {
      box.append(emoji());
    }
    return box;
  }

  function loadStills(page) {
    page.querySelectorAll("img[data-src]").forEach((img) => {
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
    });
    page.querySelectorAll("video[data-poster]").forEach((v) => {
      v.poster = v.dataset.poster;
      v.removeAttribute("data-poster");
    });
  }

  function loadVideo(page) {
    page.querySelectorAll("video[data-clip]").forEach((v) => {
      v.preload = "auto";
      v.src = clips[v.dataset.clip] || C.media + v.dataset.clip;
      v.removeAttribute("data-clip");
    });
  }

  /* Pages */

  function cover() {
    const c = C.cover;
    const p = sheet("cover", "#2233a8", "#2233a8");
    const s = el("div", "sheet");
    s.append(
      el("h1", "", c.title),
      el("p", "sub", c.sub),
    );
    const env = el("div", "envelope");
    env.innerHTML = `
      <svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 50 30 100 0V50H0Z" fill="#ff9db8"/>
        <path d="M0 50 44 22Q50 18 56 22L100 50Z" fill="#ffb5ca"/>
      </svg>
      <svg class="seal" viewBox="0 0 62 58" aria-hidden="true">
        <path d="M31 55C12 41 3 31 3 19 3 9 10 3 18 3c6 0 10 3 13 8 3-5 7-8 13-8 8 0 15 6 15 16 0 12-9 22-28 36Z" fill="#e8304f"/>
      </svg>`;
    env.append(el("p", "hint", c.hint));
    p.append(s, env);
    return p;
  }

  function day(d, i) {
    const [bg, ink, red, tape] = PAPER[i % PAPER.length];
    const p = sheet("day", bg, ink);
    p.style.setProperty("--red", red);
    p.style.setProperty("--tape", tape);
    p.style.setProperty("--tilt", `${TILT[i % TILT.length]}deg`);

    const head = el("header", "day-head");
    head.append(el("h2", "", d.title));

    const pol = el("figure", "polaroid");
    pol.append(shot(d), el("figcaption", "caption", d.caption));

    if (d.title) p.append(head);
    p.append(pol);
    if (d.more) {
      p.classList.add("has-more");
      d.more.forEach((photo) => {
        const small = el("div", "extra");
        small.append(shot({ photo, emoji: d.emoji }));
        pol.append(small);
      });
    }
    if (d.text) p.append(el("p", "text", d.text));
    if (d.stats) p.append(rows(d.stats));
    return p;
  }

  function rows(list) {
    const dl = el("dl", "rows");
    list.forEach(([k, v]) => {
      const row = el("div");
      row.append(el("dt", "", k), el("dd", "", v));
      dl.append(row);
    });
    return dl;
  }

  // She can drag the rating anywhere. Letting go sends it straight back to 5.
  function rating() {
    const r = C.rating;
    const p = sheet("rating", "#ffe27a", "#2233a8");

    const list = el("img", "list");
    list.dataset.src = C.media + r.photo;
    list.alt = r.alt;
    list.draggable = false;

    const bar = el("input");
    Object.assign(bar, { type: "range", min: 0, max: 5, step: 0.01, value: 0 });
    bar.setAttribute("aria-label", r.ask);
    const score = el("p", "score", "0/5");
    const show = () => {
      score.textContent = `${Math.round(bar.value)}/5`;
      bar.style.setProperty("--filled", `${bar.value * 20}%`);
    };

    let climbing = 0;
    const settleOnFive = () => {
      cancelAnimationFrame(climbing);
      const from = Number(bar.value);
      const start = performance.now();
      const step = (now) => {
        const t = calm ? 1 : Math.min(Math.max(now - start - 250, 0) / 600, 1);
        bar.value = from + (5 - from) * t * t;
        show();
        if (t < 1) climbing = requestAnimationFrame(step);
        else score.textContent = r.verdict;
      };
      climbing = requestAnimationFrame(step);
    };
    bar.addEventListener("input", () => { cancelAnimationFrame(climbing); show(); });
    ["change", "pointerup", "pointercancel", "touchend"].forEach((t) => bar.addEventListener(t, settleOnFive));

    // Swiper leaves anything with this class alone, so dragging the heart keeps the card still
    const rate = el("div", "rate swiper-no-swiping");
    rate.append(el("p", "", r.ask), bar, score);
    p.append(list, rate);
    return p;
  }

  function finale() {
    const f = C.finale;
    const p = sheet("finale", "#14154d", "#ffffff");
    const again = el("button", "", "Read it again");
    again.type = "button";
    again.onclick = restart;
    const foot = el("footer");
    foot.append(again);
    p.append(
      el("canvas"),
      el("p", "hint", f.hint),
      el("div", "year", f.year),
      el("h2", "", f.title),
      el("p", "text", f.text),
      el("p", "from", f.from),
      foot,
    );
    return p;
  }

  const pages = [cover(), ...C.days.map(day), rating(), finale()];
  const last = pages.length - 1;

  /* Background music. It downloads and starts on her first touch, then loops. */

  const music = new window.Audio();
  music.loop = true;
  music.preload = "none";
  music.src = C.media + C.music;
  let playing = false;
  const startMusic = () => {
    if (!music.paused) return;
    playing = true;
    music.play()?.catch(() => {});
  };
  ["pointerup", "touchend", "click", "keydown"].forEach((t) => addEventListener(t, startMusic, true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) music.pause();
    else if (playing) music.play()?.catch(() => {});
  });

  /* The stack of cards */

  const wrapper = el("div", "swiper-wrapper");
  wrapper.append(...pages);
  stack.append(wrapper);

  const swiper = new Swiper(stack, {
    effect: "cards",
    cardsEffect: { perSlideOffset: 9, perSlideRotate: 2, slideShadows: true },
    speed: calm ? 0 : 420,
    grabCursor: true,
  });

  // Shrink the polaroid and writing until long text fits a short phone
  function fit(node) {
    const box = node.querySelector(".sheet") || node;
    // Swiper adds a full-height shadow layer to each card, which isn't content
    const end = [...box.children].filter((c) => !c.matches("[class*='swiper-slide-shadow']")).pop();
    const room = parseFloat(getComputedStyle(box).paddingBottom) || 0;
    // On the cover, that bottom padding is the part hidden behind the envelope
    const spills = () => end.offsetTop + end.offsetHeight > box.clientHeight - room + 1;
    let f = 1;
    node.style.setProperty("--fit", f);
    while (spills() && f > 0.5) {
      f -= 0.04;
      node.style.setProperty("--fit", f);
    }
  }
  const fitAll = () => pages.forEach(fit);

  // Cards stay put until the last stat has arrived (matches the delays in style.css)
  let release = 0;
  const hold = (held) => { swiper.allowSlideNext = swiper.allowSlidePrev = !held; };

  function show_() {
    const at = swiper.activeIndex;
    const cur = pages[at];
    if (at > 0) loadClips();
    [cur, pages[at + 1]].filter(Boolean).forEach((p) => { loadStills(p); loadVideo(p); });

    // A card she has already read lets her move on straight away
    const stats = cur.classList.contains("on") ? 0 : cur.querySelectorAll(".rows > div").length;
    clearTimeout(release);
    hold(stats > 0);
    if (stats) release = setTimeout(() => hold(false), stats * 700 + 300);

    pages.forEach((p, i) => {
      p.inert = i !== at;
      if (i !== at) p.querySelector("video")?.pause();
    });
    // If the phone refuses to autoplay (low power mode), the still stays up
    if (!calm) cur.querySelector("video")?.play()?.catch(() => {});
    // Let the undeveloped film paint first, then develop it
    requestAnimationFrame(() => requestAnimationFrame(() => cur.classList.add("on")));

    $("announce").textContent = [...cur.querySelectorAll("h1, h2, p, .caption, dl > div")]
      .map((n) => [...n.children].map((c) => c.textContent).join(": ") || n.textContent)
      .filter(Boolean).join(". ");
    if (at === last) party(cur); else stopParty();
  }

  swiper.on("slideChange", () => {
    navigator.vibrate?.(12);
    show_();
  });

  // Tap the left edge to go back, anywhere else to go on
  swiper.on("tap", (_, e) => {
    if (e.target.closest?.("button, .rate")) return;
    const point = e.changedTouches?.[0] || e;
    if (swiper.activeIndex === last) return burst(point.clientX, point.clientY);
    const box = stack.getBoundingClientRect();
    if (point.clientX - box.left < box.width * 0.28) swiper.slidePrev();
    else swiper.slideNext();
  });

  function restart() {
    hold(false);
    pages.forEach((p) => p.classList.remove("on"));
    swiper.slideTo(0, 0);
  }

  addEventListener("keydown", (e) => {
    if (e.target.closest?.("button, input")) return;
    if (e.key === "ArrowRight" || e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (swiper.activeIndex === last) burst(innerWidth / 2, innerHeight * 0.3); else swiper.slideNext();
    }
    if (e.key === "ArrowLeft") swiper.slidePrev();
  });

  addEventListener("resize", () => {
    fitAll();
    if (show) sizeSky();
  });

  /* Fireworks */

  let show = null;
  const SPARKS = ["#ffe27a", "#ff9db8", "#ffffff", "#86bfff", "#ff6b81", "#b096ff"];

  function party(page) {
    if (show) return;
    const canvas = page.querySelector("canvas");
    show = { canvas, ctx: canvas.getContext("2d"), bits: [], raf: 0, wait: 0, before: 0 };
    sizeSky();
    if (!calm) show.raf = requestAnimationFrame(frame);
  }

  function stopParty() {
    if (!show) return;
    cancelAnimationFrame(show.raf);
    show = null;
  }

  function sizeSky() {
    const r = Math.min(devicePixelRatio || 1, 2);
    show.w = show.canvas.clientWidth;
    show.h = show.canvas.clientHeight;
    show.canvas.width = show.w * r;
    show.canvas.height = show.h * r;
    show.ctx?.setTransform(r, 0, 0, r, 0, 0);
  }

  function burst(clientX, clientY) {
    if (!show || calm || show.bits.length > 700) return;
    const box = show.canvas.getBoundingClientRect();
    explode(clientX - box.left, clientY - box.top, Math.random() < 0.5);
    navigator.vibrate?.(10);
  }

  function explode(x, y, heart) {
    const colour = SPARKS[Math.floor(Math.random() * SPARKS.length)];
    const size = 0.8 + Math.random() * 0.5;
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      let vx, vy;
      if (heart) {
        vx = 16 * Math.sin(a) ** 3 * 9 * size;
        vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 9 * size;
      } else {
        const v = (70 + Math.random() * 130) * size;
        vx = Math.cos(a) * v;
        vy = Math.sin(a) * v;
      }
      show.bits.push({ x, y, vx, vy, life: 1, colour });
    }
  }

  function frame(now) {
    if (!show) return;
    const { ctx, w, h } = show;
    const dt = Math.min((now - (show.before || now)) / 1000, 0.05);
    show.before = now;
    show.wait -= dt;
    if (show.wait <= 0) {
      explode(w * (0.15 + Math.random() * 0.7), h * (0.1 + Math.random() * 0.34), Math.random() < 0.4);
      show.wait = 0.9 + Math.random() * 0.9;
    }
    ctx.clearRect(0, 0, w, h);
    show.bits = show.bits.filter((b) => (b.life -= dt * 0.62) > 0);
    for (const b of show.bits) {
      const slow = Math.exp(-1.5 * dt);
      b.vx *= slow;
      b.vy = b.vy * slow + 46 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      ctx.globalAlpha = Math.min(b.life * 1.4, 1);
      ctx.fillStyle = b.colour;
      ctx.beginPath();
      ctx.arc(b.x, b.y, 2.3 * b.life + 0.5, 0, 7);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    show.raf = requestAnimationFrame(frame);
  }

  /* Start. The cover shows first, then every photo loads behind it. */

  fitAll();
  show_();
  const loadAll = () => pages.forEach(loadStills);
  if (document.readyState === "complete") loadAll();
  else addEventListener("load", loadAll, { once: true });
  document.fonts?.ready.then(fitAll);
})();
