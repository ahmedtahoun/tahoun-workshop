// Plays the hero chat. Without this script the page shows the first chat, finished.
(() => {
  const box = document.getElementById("demo");
  const d = JSON.parse(document.getElementById("demo-data").textContent);
  const log = box.querySelector(".log"), chips = box.querySelector(".chips"), saved = box.querySelector(".saved"), tabs = [...box.querySelectorAll("[data-i]")];
  const cta = document.getElementById("heroCta"), title = box.querySelector(".who strong");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let run = 0; // a new run stops the one before it
  const wait = (ms) => new Promise((r) => setTimeout(r, still ? 0 : ms));
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const add = (n) => { log.append(n); log.scrollTo({ top: log.scrollHeight, behavior: still ? "auto" : "smooth" }); return n; };
  const bubble = (who, text) => { const n = el("p", "b " + who, text); n.dir = "auto"; return n; };

  async function exchange(pair, id) {
    add(bubble("in", pair[0]));
    await wait(650); if (id !== run) return false;
    const dots = el("p", "b out dots"); dots.setAttribute("aria-hidden", "true"); dots.append(el("i"), el("i"), el("i")); add(dots);
    await wait(700 + Math.min(900, pair[1].length * 11)); if (id !== run) return false;
    dots.replaceWith(bubble("out", pair[1])); log.scrollTo({ top: log.scrollHeight, behavior: still ? "auto" : "smooth" });
    await wait(1000);
    return id === run;
  }
  function offer(item, left) {
    chips.replaceChildren(...left.map((pair) => {
      const b = el("button", "", pair[0]); b.type = "button"; b.dir = "auto";
      b.onclick = async () => {
        log.setAttribute("aria-live", "polite");
        const id = ++run, rest = left.filter((x) => x !== pair);
        offer(item, rest); chips.inert = true; log.focus({ preventScroll: true });
        if (await exchange(pair, id)) chips.inert = false;
      };
      return b;
    }));
    if (left.length < 2) { const b = el("button", "again", d.again); b.type = "button"; b.onclick = () => play(item); chips.append(b); }
    chips.inert = false;
  }
  async function play(item) {
    const id = ++run;
    log.replaceChildren(); chips.replaceChildren(); saved.classList.remove("show"); box.classList.add("on");
    title.textContent = item.name;
    await wait(150); if (id !== run) return;
    if (!(await exchange(item.chat[0], id))) return;
    if (!(await exchange(item.chat[1], id))) return;
    saved.querySelector("span").textContent = item.saved; saved.classList.add("show");
    offer(item, item.chat.slice(2));
  }
  tabs.forEach((t) => (t.onclick = () => {
    const item = d.items[t.dataset.i];
    tabs.forEach((x) => x.setAttribute("aria-pressed", x === t));
    cta.textContent = item.cta; cta.href = "https://wa.me/201288884313?text=" + encodeURIComponent(item.msg);
    log.setAttribute("aria-live", "polite"); play(item);
  }));
  // Start when the chat is on screen, so phone visitors see it from the first message.
  const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { io.disconnect(); if (!run) play(d.items[0]); } }, { threshold: 0.35 });
  io.observe(box);
})();
