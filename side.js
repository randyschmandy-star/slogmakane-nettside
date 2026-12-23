(() => {
  const $ = s => document.querySelector(s);
  const el = (navn, attr = {}, ...barn) => {
    const e = document.createElement(navn);
    for (const [k, v] of Object.entries(attr)) if (v != null) e.setAttribute(k, v);
    e.append(...barn.filter(b => b != null));
    return e;
  };
  const spelikon = () => {
    const t = document.createElement("template");
    t.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#ffae3b"/><path d="M25 19l22 13-22 13z" fill="#140b00"/></svg>';
    return t.content.firstChild;
  };
  // Førehandsvisinga på claude.ai sperrar spelarar frå andre nettstader. Der viser me ein merknad i spelaren.
  const kanBygge = !window.FORHANDSVISNING;

  /* Meny */
  const topp = $("#topp"), menyknapp = $(".menyknapp");
  const meny = aapen => { topp.classList.toggle("aapen", aapen); menyknapp.setAttribute("aria-expanded", aapen); };
  menyknapp.addEventListener("click", () => meny(!topp.classList.contains("aapen")));
  $("#meny").addEventListener("click", () => meny(false));
  addEventListener("keydown", e => { if (e.key === "Escape") meny(false); });
  const rull = () => topp.classList.toggle("fast", scrollY > 60);
  addEventListener("scroll", rull, { passive: true }); rull();

  /* Tittelen: nokre nettlesarar (til dømes i Messenger) forstørrar all tekst etter skriftvalet på telefonen.
     Då krympar me tittelen og knappane øvst, så dei får plass. */
  const rot = document.documentElement, tittel = $(".hero h1");
  const passTittel = () => {
    rot.style.removeProperty("--krymp");
    const plass = rot.clientWidth - 2 * tittel.offsetLeft, breidd = tittel.getBoundingClientRect().width;
    if (breidd > plass) rot.style.setProperty("--krymp", (plass / breidd).toFixed(4));
  };
  passTittel(); addEventListener("resize", passTittel); addEventListener("load", passTittel); document.fonts?.ready.then(passTittel);

  /* Toppfilm: startar utan lyd, og stoggar når han er rulla ut av biletet */
  const film = $("#toppfilm"), lyd = $("#lyd");
  const roleg = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const spelFilm = () => film.play().catch(() => {});
  const settLyd = paa => {
    film.muted = !paa;
    lyd.classList.toggle("er-paa", paa);
    lyd.querySelector("span").textContent = paa ? "Slå av lyden" : "Slå på lyden";
  };
  film.muted = true;
  if (!roleg) spelFilm();
  lyd.addEventListener("click", () => {
    const paa = film.muted;
    if (paa) lukkMusikk();
    settLyd(paa);
    if (paa) spelFilm();
  });
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) film.pause();
    else if (!roleg || !film.muted) spelFilm();
  }, { threshold: 0.1 }).observe(film);

  /* Konsertar */
  const mnd = ["jan", "feb", "mars", "april", "mai", "juni", "juli", "aug", "sep", "okt", "nov", "des"];
  const mndLang = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
  const dagar = ["Søndag", "Måndag", "Tysdag", "Onsdag", "Torsdag", "Fredag", "Laurdag"];
  const no = new Date();
  const iDag = [no.getFullYear(), String(no.getMonth() + 1).padStart(2, "0"), String(no.getDate()).padStart(2, "0")].join("-");
  const datotekst = k => {
    if (k.datotekst) return k.datotekst;
    const [, m, dag] = k.dato.split("-").map(Number);
    return dag ? `${dag}. ${mnd[m - 1]}` : m ? mnd[m - 1] : "";
  };
  const vekedag = d => { const [a, m, dag] = d.split("-").map(Number); return `${dagar[new Date(a, m - 1, dag).getDay()]} ${dag}. ${mndLang[m - 1]} ${a}`; };
  const alle = [...(window.KONSERTAR || [])].sort((a, b) => a.dato.localeCompare(b.dato));
  const kommande = alle.filter(k => k.dato >= iDag), spela = alle.filter(k => k.dato < iDag).reverse();
  const liste = $("#kommande");
  for (const k of kommande) {
    const kvar = [vekedag(k.dato), k.tid && "kl. " + k.tid, k.stad, k.by].filter(Boolean).join(", ");
    const trygg = /^https?:\/\//.test(k.lenke || "");
    const knapp = trygg && !k.status ? el("a", { class: "knapp", href: k.lenke, target: "_blank", rel: "noopener", "aria-label": `Billettar til ${k.tittel}` }, "Billettar", k.billettar ? el("small", {}, "via " + k.billettar) : null)
      : k.status ? el("span", { class: "status" }, k.status) : null;
    liste.append(el("li", {},
      el("time", { datetime: k.dato }, datotekst(k)),
      el("div", {}, el("h3", {}, k.tittel), el("p", {}, kvar)),
      knapp));
  }
  if (!kommande.length) liste.replaceWith(el("p", { class: "ingen" }, "Nye konsertar er på veg. Følg med på Facebook."));
  if (spela.length) {
    const aar = new Map();
    for (const k of spela) { const a = k.dato.slice(0, 4); aar.has(a) ? aar.get(a).push(k) : aar.set(a, [k]); }
    for (const [a, ks] of aar) $("#tidlegare .aar").append(el("section", {}, el("h3", {}, a), el("ul", {}, ...ks.map(k =>
      el("li", {}, datotekst(k) ? el("time", { datetime: k.dato }, datotekst(k)) : null, el("div", {}, k.tittel, el("span", {}, [k.stad, k.by].filter(Boolean).join(", "))))))));
  } else $("#tidlegare").remove();

  /* Video */
  const lerret = $("#lerret"), videoar = window.VIDEOAR || [];
  const bilete = v => el("img", { src: `bilder/video/${v.youtube}.jpg`, alt: "", loading: "lazy" });
  const merk = v => document.querySelectorAll("#videoliste button").forEach(b => b.dataset.id === v.youtube ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
  const spelVideo = v => {
    merk(v);
    settLyd(false);
    lukkMusikk();
    lerret.replaceChildren(kanBygge
      ? el("iframe", { src: `https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0`, title: v.tittel, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowfullscreen: "", referrerpolicy: "strict-origin-when-cross-origin" })
      : el("div", { class: "merknad" }, bilete(v), el("p", {}, el("b", {}, v.tittel), "Filmen spelar her når sida ligg på nett. Førehandsvisinga sperrar YouTube.")));
  };
  const visVideo = v => {
    merk(v);
    const b = el("button", { "aria-label": "Spel " + v.tittel }, bilete(v), spelikon(), el("span", {}, v.tittel));
    b.addEventListener("click", () => spelVideo(v));
    lerret.replaceChildren(b);
  };
  for (const v of videoar) {
    const b = el("button", { "data-id": v.youtube }, el("span", { class: "rute" }, bilete(v), spelikon()), v.tittel);
    b.addEventListener("click", () => { spelVideo(v); lerret.scrollIntoView({ block: "center" }); lerret.firstElementChild.focus({ preventScroll: true }); });
    $("#videoliste").append(el("li", {}, b));
  }

  /* Musikk */
  const spelar = $("#spelar"), visKnapp = $("#p-vis"), bak = document.querySelectorAll("body > header, body > main, body > footer");
  let kontroll = null, ventar = null, lasta = false, lista = [], nr = -1, plateNo = null, sist = 0, byter = false, sisteFokus = null;
  const songTekst = '<svg class="lyd-ikon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8v12M8 3v17M13 10v10M18 6v14"/></svg>';

  // Spelaren er anten stor, med omslag og alle låtane, eller ei smal rad nedst på sida.
  const vis = stor => {
    if (stor && !spelar.classList.contains("stor")) sisteFokus = document.activeElement;
    spelar.hidden = false;
    spelar.classList.toggle("stor", stor);
    stor ? spelar.setAttribute("role", "dialog") : spelar.removeAttribute("role");
    document.body.classList.toggle("spelar-stor", stor);
    document.body.classList.toggle("spelar-open", !stor);
    bak.forEach(e => { e.inert = stor; });
    visKnapp.querySelector("span").textContent = stor ? "Minimer" : "Vis låtane";
    if (stor) visKnapp.focus({ preventScroll: true }); else sisteFokus?.focus({ preventScroll: true });
  };
  function lukkMusikk() {
    if (spelar.hidden) return;
    kontroll?.pause();
    if (spelar.classList.contains("stor")) vis(false);
    spelar.hidden = true; document.body.classList.remove("spelar-open");
  }
  const merkSong = (iGang, del) => $("#songar").querySelectorAll("button").forEach((b, i) => {
    const no = i === nr;
    no ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current");
    b.classList.toggle("spelar-no", no && iGang);
    b.style.setProperty("--del", no ? del : 0);
  });
  const oppdater = ({ data: { isPaused, position, duration } }) => {
    if (byter) { if (isPaused || position > 2000) return; byter = false; }
    const ferdig = duration > 0 && (position >= duration - 250 || (isPaused && position < 500 && sist > duration - 2500));
    sist = position;
    if (ferdig && nr + 1 < lista.length) { spelSong(nr + 1); return; }
    merkSong(!isPaused, duration ? position / duration : 0);
  };
  const spelSong = i => {
    nr = i; sist = 0; byter = true;
    merkSong(false, 0);
    if (!kanBygge) {
      $("#spotify").replaceChildren(el("p", { class: "merknad" }, el("b", {}, lista[i][0]), "Låten spelar her på den ekte nettsida. Førehandsvisinga sperrar Spotify."));
      return;
    }
    const uri = "spotify:track:" + lista[i][2];
    if (kontroll) { kontroll.loadUri(uri); kontroll.play(); return; }
    ventar = uri;
    if (lasta) return;
    lasta = true;
    window.onSpotifyIframeApiReady = api => api.createController($("#spotify"), { uri: ventar, width: "100%", height: 80, theme: "dark" }, c => {
      const fyrste = ventar;
      kontroll = c;
      let starta = false;
      c.addListener("ready", () => { if (starta) return; starta = true; if (ventar !== fyrste) c.loadUri(ventar); c.play(); });
      c.addListener("playback_update", oppdater);
    });
    const s = el("script", { src: "https://open.spotify.com/embed/iframe-api/v1" });
    s.onerror = () => { lasta = false; s.remove(); $("#spotify").textContent = "Fekk ikkje kontakt med Spotify. Prøv ein gong til."; };
    document.body.append(s);
  };
  const spelPlate = p => {
    settLyd(false);
    if (lerret.querySelector("iframe") && videoar[0]) visVideo(videoar[0]);
    if (plateNo !== p) {
      plateNo = p;
      lista = (window.SONGAR || {})[p.spotify] || [];
      document.querySelectorAll("[data-plate]").forEach(b => b.setAttribute("aria-current", b.dataset.plate === p.spotify));
      $("#p-bilde").src = "bilder/omslag/" + p.bilde;
      $("#p-tittel").textContent = p.tittel;
      $("#p-info").textContent = [p.aar, p.info].filter(Boolean).join(", ");
      $("#songar").replaceChildren(...lista.map(([tittel, lengd], i) => {
        const b = el("button", {}, el("span", { class: "song-nr" }, String(i + 1)), el("span", { class: "song-tittel" }, tittel), el("span", { class: "song-tid" }, lengd));
        b.querySelector(".song-nr").insertAdjacentHTML("beforeend", songTekst);
        b.addEventListener("click", () => { if (i === nr && kontroll && !byter) kontroll.togglePlay(); else spelSong(i); });
        return el("li", {}, b);
      }));
      $("#songar").scrollTop = 0;
      vis(true);
      if (lista.length) spelSong(0);
    } else { vis(true); kontroll?.resume?.(); }
  };
  visKnapp.addEventListener("click", () => vis(!spelar.classList.contains("stor")));
  $("#p-lukk").addEventListener("click", lukkMusikk);
  spelar.addEventListener("click", e => { if (e.target === spelar) vis(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && spelar.classList.contains("stor")) vis(false); });
  const plate = (p, medTittel) => {
    const b = el("button", { "data-plate": p.spotify, "aria-label": `Spel ${p.tittel}, ${p.aar}` },
      el("span", { class: "om" }, el("img", { src: "bilder/omslag/" + p.bilde, alt: "", loading: "lazy", width: 640, height: 640 }), spelikon()),
      medTittel ? el("b", {}, p.tittel) : "", el("small", {}, String(p.aar)));
    b.addEventListener("click", () => spelPlate(p));
    return el("li", {}, b);
  };
  const album = window.ALBUM || [];
  $("#album").append(...album.map(p => plate(p, true)));
  $("#singler").append(...(window.SINGLER || []).map(p => plate(p, false)));
  $("#spel-hero").addEventListener("click", () => { if (album[0]) spelPlate(album[0]); });
  if (videoar[0]) visVideo(videoar[0]);

  /* Butikk */
  const { butikk = {}, epost = [] } = window.INNSTILLINGAR || {};
  if (butikk.namn) {
    const adresse = `https://${butikk.namn}.${butikk.domene}`;
    $("#butikktekst").textContent = "Klede, koppar og anna med måkane på. Butikken opnar seg hos Spreadshirt, som trykkjer og sender varene.";
    // Lenkjene opnar butikken hos Spreadshirt i ei ny fane. Betalinga verkar ikkje når butikken er bygd inn på sida.
    const lenke = (vare, attr, ...barn) => el("a", { href: adresse + "/" + vare, target: "_blank", rel: "noopener", ...attr }, ...barn);
    $("#butikkvalg").append(lenke("", { class: "knapp" }, "Opne butikken"));
    const varer = window.VARER || [], midt = Math.ceil(varer.length / 2);
    document.querySelectorAll(".karusell").forEach((karusell, i) => {
      const rad = karusell.querySelector(".varer"), [att, fram] = karusell.querySelectorAll("button");
      rad.append(...(i ? varer.slice(midt) : varer.slice(0, midt)).map(v => el("li", {}, lenke(v.vare, {}, el("img", { src: "bilder/varer/" + v.bilde, alt: "", loading: "lazy", width: 420, height: 420 }), v.tittel))));
      const pilar = () => {
        att.disabled = rad.scrollLeft < 5;
        fram.disabled = rad.scrollLeft + rad.clientWidth > rad.scrollWidth - 5;
      };
      const bla = retning => rad.scrollBy({ left: retning * rad.clientWidth * 0.9 });
      att.addEventListener("click", () => bla(-1));
      fram.addEventListener("click", () => bla(1));
      rad.addEventListener("scroll", pilar, { passive: true });
      addEventListener("resize", pilar);
      pilar();
    });
  } else $("#butikk").remove();

  /* Kontakt */
  $("#epost").append(...epost.map(adr => el("a", { class: "knapp", href: "mailto:" + adr }, adr)));

  /* Bilete i stor vising */
  const stor = $("#storbilde");
  document.querySelectorAll(".bilder button,.bilder-klikk button").forEach(b => b.addEventListener("click", () => {
    const i = b.querySelector("img"), s = stor.querySelector("img");
    s.src = i.src; s.alt = i.alt; b.setAttribute("aria-label", "Vis stort: " + i.alt); stor.showModal();
  }));
  stor.addEventListener("click", e => { if (e.target.tagName !== "IMG") stor.close(); });
})();
