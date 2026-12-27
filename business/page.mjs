// Makes the English and Arabic pages from data.mjs.
import { software, training, work, videos, playlist, logos, text } from "./data.mjs";
import { demo } from "./demo.mjs";
const e = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const SITE = "https://tahoun.wheretospot.com";
export function page(lang) {
  const d = demo[lang], first = d.items[0];
  const t = text[lang], ar = lang === "ar", L = (x, k) => (ar && x[k + "Ar"]) || x[k];
  const wa = `https://wa.me/201288884313?text=${encodeURIComponent(t.msg)}`;
  const waTr = `https://wa.me/201288884313?text=${encodeURIComponent(t.trMsg)}`;
  const A = "/business/assets/";
  const url = SITE + (ar ? "/business/ar/" : "/business/");
  return `<!doctype html>
<html lang="${lang}" dir="${ar ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.title)}</title>
<meta name="description" content="${e(t.desc)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}/business/"><link rel="alternate" hreflang="ar" href="${SITE}/business/ar/">
<meta property="og:title" content="${e(t.title)}"><meta property="og:description" content="${e(t.desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/assets/og.png">
<meta name="theme-color" content="#14202b">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%2314202b'/><rect x='27' y='14' width='10' height='36' rx='2' fill='%23f0803c'/></svg>">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/business/style.css?v=2">
<script>document.documentElement.classList.add("js")</script>
</head>
<body>
<header class="hero"><div class="wrap">
  <div class="top"><p class="name">${e(t.name)}<i class="cur"></i></p><a class="lang" href="${ar ? "/business/" : "/business/ar/"}" lang="${ar ? "en" : "ar"}">${t.other}</a></div>
  <p class="role">${e(t.role)}</p>
  <div class="split">
  <div class="say"><h1>${e(t.h1)}</h1>
  <p class="lead">${e(t.lead)}</p>
  <p class="cta"><a class="btn" id="heroCta" href="${e(wa)}">${e(t.wa)}</a><a class="link" href="#work">${e(t.demo)}</a></p></div>
  <div class="demo" id="demo">
    <div class="tabs" role="group" aria-label="${e(d.pick)}"><span>${e(d.pick)}</span>${d.items.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${e(x.tab)}</button>`).join("")}</div>
    <div class="chat">
      <div class="who"><p><strong>${e(first.name)}</strong><span>${e(d.status)}</span></p><time>${e(d.time)}</time></div>
      <div class="log" role="log" tabindex="-1" aria-live="off">${first.chat.slice(0, 2).map(([q, a]) => `<p class="b in" dir="auto">${e(q)}</p><p class="b out" dir="auto">${e(a)}</p>`).join("")}</div>
      <p class="saved show"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg><span>${e(first.saved)}</span></p>
      <div class="try"><p>${e(d.ask)}</p><div class="chips"></div></div>
    </div>
    <p class="note">${e(d.note)}</p>
  </div>
  </div>
</div></header>
<main>
<section class="wrap" id="work"><h2>${e(t.swH)}</h2><p class="sub">${e(t.swP)}</p>
<ul class="apps">${software.map((x) => `
  <li><a href="${(ar && x.urlAr) || x.url}" target="_blank" rel="noopener"><img src="${A}${x.img}.webp" alt="" width="800" height="500" loading="lazy">
  <span class="cap"><strong>${e(L(x, "name"))}</strong><span>${e(x[lang])}</span><em dir="ltr">${x.show || x.url.replace(/^https:\/\/|\/en$/g, "")}</em></span></a></li>`).join("")}
</ul></section>
<section class="wrap" id="training"><h2>${e(t.trH)}</h2><p class="sub">${e(t.trP)}</p>
<div class="train"><img src="${A}${training.img}.webp" alt="${e(t.trAlt)}" width="900" height="600" loading="lazy">
<div><ul class="offers">${training.offers.map((x) => `<li><strong>${x.url ? `<a href="${(ar && x.urlAr) || x.url}" target="_blank" rel="noopener">${e(x[lang][0])}</a>` : e(x[lang][0])}</strong>${e(x[lang][1])}</li>`).join("")}</ul>
<h3>${e(t.trPast)}</h3><ul class="past">${training.past.map((x) => `<li><strong>${e(x[lang][0])}</strong>${e(x[lang][1])}</li>`).join("")}</ul>
<p class="cta"><a class="btn" href="${e(waTr)}">${e(t.trBtn)}</a></p></div></div></section>
<section class="wrap" id="brands"><h2>${e(t.wkH)}</h2><p class="sub">${e(t.wkP)}</p>
<ul class="logos" aria-label="${e(t.logoH)}">${logos.map((x) => { const i = `<img src="${A}logos/${x.f}.webp" alt="${e(x.name)}" loading="lazy">`; return `<li>${x.to ? `<a href="#${x.to}">${i}</a>` : i}</li>`; }).join("")}</ul>
<ul class="work">${work.map((x) => `
  <li id="${x.id}"><img src="${A}${x.img}.webp" alt="${e(L(x, "client"))}: ${e(x[lang])}" width="640" height="480" loading="lazy"><p><strong>${e(L(x, "client"))}</strong> ${e(x[lang])}${x.kind === "design" ? ` <small>${e(t.design)}</small>` : ""}</p></li>`).join("")}
</ul>
<div id="videos" class="videos"><h3>${e(t.vidH)}</h3><ul>${videos.map((x) => `<li><a href="https://www.youtube.com/watch?v=${x.yt}" target="_blank" rel="noopener">${e(x.client)}<span>${e(x[lang])}</span></a></li>`).join("")}</ul><p><a href="${playlist}" target="_blank" rel="noopener">${e(t.vidAll)}</a></p></div>
</section>
</main>
<footer><div class="wrap"><h2>${e(t.endH)}</h2><p>${e(t.endP)}</p><p class="cta"><a class="btn" href="${e(wa)}">${e(t.wa)}</a></p>
<p class="contact"><a href="tel:+201288884313" dir="ltr">+20 128 888 4313</a><a href="mailto:atahoun@wheretospot.com" dir="ltr">atahoun@wheretospot.com</a></p></div></footer>
<script type="application/json" id="demo-data">${JSON.stringify({ again: d.again, items: d.items }).replace(/</g, "\\u003c")}</script>
<script src="/business/hero.js?v=2" defer onerror="document.documentElement.classList.remove('js')"></script>
</body></html>
`;
}
