/* ===== راوتر — Router Manager (app) ===== */
(function () {
  "use strict";

  const ic = (p) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>";

  const ICONS = {
    home: ic('<path d="M3.6 10.6 12 3.7l8.4 6.9"/><path d="M5.9 9.7V20.3h12.2V9.7"/>'),
    devices: ic('<rect x="2.6" y="4.2" width="18.8" height="12" rx="2.2"/><path d="M8.4 20.2h7.2"/>'),
    settings: ic('<circle cx="12" cy="12" r="3.1"/><path d="M12 3v2.2M12 18.8V21M4.2 12H2M22 12h-2.2M6.6 6.6 5 5M19 19l-1.6-1.6M6.6 17.4 5 19M19 5l-1.6 1.6"/>'),
    account: ic('<circle cx="12" cy="8.2" r="3.5"/><path d="M4.8 20c1.5-3.5 4.1-5 7.2-5s5.7 1.5 7.2 5"/>'),
    router: ic('<rect x="2.8" y="13.2" width="18.4" height="6.8" rx="2.2"/><path d="M6.6 16.6h.01M9.8 16.6h.01"/><path d="M6.6 13.2V9.6M17.4 13.2V9.6"/><path d="M8.7 6.8a4.8 4.8 0 0 1 6.6 0"/><path d="M6.2 4.2a8.4 8.4 0 0 1 11.6 0"/>'),
    speed: ic('<path d="M3.8 17.4a8.4 8.4 0 1 1 16.4 0"/><path d="M12 17.2 15.6 12"/><circle cx="12" cy="17.4" r="1.3"/>'),
    signal: ic('<path d="M4.2 19.4v-4M9.4 19.4v-8.2M14.6 19.4V7.6M19.8 19.4V4.2"/>'),
    power: ic('<path d="M12 3.4v8.2"/><path d="M6.6 6.6a8 8 0 1 0 10.8 0"/>'),
    edit: ic('<path d="M4 20h4L18.4 9.6l-4-4L4 16z"/><path d="M14.4 5.6 18.4 9.6"/>'),
    lock: ic('<rect x="4.6" y="10" width="14.8" height="10.4" rx="2.6"/><path d="M8.2 10V7.6a3.8 3.8 0 0 1 7.6 0V10"/>'),
    bell: ic('<path d="M6.2 9.4a5.8 5.8 0 0 1 11.6 0c0 3.9 1.4 5.4 1.4 5.4H4.8s1.4-1.5 1.4-5.4z"/><path d="M10 18a2 2 0 0 0 4 0"/>'),
    plus: ic('<path d="M12 5.2v13.6M5.2 12h13.6"/>'),
    back: ic('<path d="M9.4 5.2 16.2 12l-6.8 6.8"/>'),
    chevron: ic('<path d="M14.6 5.2 7.8 12l6.8 6.8"/>'),
    shield: ic('<path d="M12 3.2 19 6v5.9c0 4.4-2.9 7.4-7 8.9-4.1-1.5-7-4.5-7-8.9V6z"/><path d="M9.2 12.1 11.3 14.2 15.2 10.3"/>'),
    wifi: ic('<path d="M3.6 9.1a12.4 12.4 0 0 1 16.8 0"/><path d="M6.7 12.6a8 8 0 0 1 10.6 0"/><path d="M9.7 16a4 4 0 0 1 4.6 0"/><circle cx="12" cy="19.2" r="1"/>'),
    clock: ic('<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.2 2"/>'),
    cloud: ic('<path d="M7.2 18h9.6a4 4 0 0 0 .4-8 6 6 0 0 0-11.3 1.4A3.3 3.3 0 0 0 7.2 18z"/>'),
    download: ic('<path d="M12 4.2v9.6"/><path d="M8.2 10.6 12 14.4l3.8-3.8"/><path d="M5 19.4h14"/>'),
    upload: ic('<path d="M12 19.8V10.2"/><path d="M8.2 13.4 12 9.6l3.8 3.8"/><path d="M5 4.6h14"/>'),
    ping: ic('<path d="M3.4 13.2h4l2-5.4 3.2 10.4 2.4-6.4 1.6 3.4h4"/>'),
    trash: ic('<path d="M5 7.2h14"/><path d="M9.4 7.2V5.4h5.2v1.8"/><path d="M7.2 7.2 8.2 20h7.6l1-12.8"/>'),
    copy: ic('<rect x="9" y="9" width="11.2" height="11.2" rx="2.6"/><path d="M15.2 5.6A2.6 2.6 0 0 0 12.6 3H6.4A2.6 2.6 0 0 0 3.8 5.6v6.2a2.6 2.6 0 0 0 2.6 2.6"/>'),
    check: ic('<path d="M5 12.6 9.4 17 19 6.4"/>'),
    x: ic('<path d="M6 6l12 12M18 6 6 18"/>'),
    phone: ic('<rect x="6.6" y="2.8" width="10.8" height="18.4" rx="2.6"/><path d="M10.6 18.2h2.8"/>'),
    laptop: ic('<rect x="4.2" y="5" width="15.6" height="9.8" rx="1.8"/><path d="M2.6 17.8h18.8"/>'),
    tv: ic('<rect x="2.8" y="4.8" width="18.4" height="11.8" rx="2"/><path d="M8.4 20h7.2"/><path d="M12 16.6V20"/>'),
    tablet: ic('<rect x="5" y="3.4" width="14" height="17.2" rx="2.4"/><path d="M11 17.8h2"/>'),
    help: ic('<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .9-1 1.6"/><circle cx="12" cy="16.7" r=".9"/>'),
    info: ic('<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.4"/><circle cx="12" cy="7.9" r=".9"/>'),
    refresh: ic('<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20.2 4.4v4.6h-4.6"/>'),
    play: ic('<path d="M8.4 5.6 18 12l-9.6 6.4z"/>'),
    search: ic('<circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8 20.4 20.4"/>'),
    alert: ic('<path d="M12 4.2 21 19.6H3z"/><path d="M12 9.6v4.2"/><circle cx="12" cy="16.6" r=".9"/>'),
    data: ic('<path d="M4 19.6V9.4M9.3 19.6V4.4M14.6 19.6v-7.2M19.9 19.6V7.2"/>'),
    globe: ic('<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8"/><path d="M12 3.6c2.2 2.3 3.3 5.1 3.3 8.4S14.2 18.1 12 20.4c-2.2-2.3-3.3-5.1-3.3-8.4S9.8 5.9 12 3.6z"/>'),
  };

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- state ---------- */
  const KEY = "router-manager:v1";
  const APP_VERSION = "1.0.1";
  const EMPTY = {
    v: 1,
    profile: { name: "" },
    settings: { theme: "system", notify: false },
    network: { ssid: "" },
    routers: [],
    devices: [],
    tests: [],
    schedules: [],
    sec: { at: null, state: null },
    plan: { quotaGB: 0, cycleDay: 1, usedGB: 0, usedAt: null },
    phone: { gistId: "", record: null, at: 0, error: "" },
    session: { bytes: 0, reqs: 0 },
  };
  let S = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(EMPTY));
      const o = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(EMPTY)), o);
    } catch (e) {
      return JSON.parse(JSON.stringify(EMPTY));
    }
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {
      toast("مساحة التخزين على الجهاز ممتلئة");
    }
  }
  const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);

  /* ---------- ui helpers ---------- */
  let toastT = null;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("on"), 2400);
  }
  function paintIcons(root) {
    $$("[data-ico]", root || document).forEach((el) => {
      if (el.dataset.painted) return;
      el.innerHTML = ICONS[el.dataset.ico] || "";
      el.dataset.painted = "1";
    });
  }
  const num = (n, d) => (n == null || isNaN(n) ? "—" : Number(n).toFixed(d == null ? 0 : d));
  function fmtDate(ts) {
    const d = new Date(ts);
    const p = (x) => String(x).padStart(2, "0");
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + " · " + p(d.getHours()) + ":" + p(d.getMinutes());
  }

  /* ---------- theme ---------- */
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  function applyTheme() {
    const mode = S.settings.theme || "system";
    const dark = mode === "dark" || (mode === "system" && mq.matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    const dt = $("#darkToggle"), st = $("#sysToggle");
    if (dt) dt.setAttribute("aria-checked", dark ? "true" : "false");
    if (st) st.setAttribute("aria-checked", mode === "system" ? "true" : "false");
    if (dt) dt.disabled = mode === "system";
  }
  mq.addEventListener("change", () => {
    if ((S.settings.theme || "system") === "system") applyTheme();
  });

  /* ---------- navigation ---------- */
  const TITLES = {
    home: ["الراوتر", "إدارة الشبكة المنزلية"],
    devices: ["الأجهزة", "كل اللي سجّلته على شبكتك"],
    speed: ["اختبار السرعة", "قياس حقيقي من جهازك"],
    security: ["فحص الأمان", "اللي المتصفح يقدر يشوفه"],
    consumption: ["الاستهلاك", "الباقة واستهلاك التطبيق"],
    settings: ["الإعدادات", "شبكتك وتطبيقك"],
    account: ["حسابي", "بياناتك على جهازك"],
  };
  const SUB_VIEWS = { speed: 1, security: 1, consumption: 1 };
  let current = "home";

  function show(view, opts) {
    if (!TITLES[view]) view = "home";
    current = view;
    $$(".view").forEach((v) => v.classList.add("hidden"));
    const el = $("#v-" + view);
    if (el) el.classList.remove("hidden");
    const t = TITLES[view];
    $("#abTitle").textContent = t[0];
    $("#abSub").textContent = t[1];
    const isSub = !!SUB_VIEWS[view];
    $("#backBtn").classList.toggle("hidden", !isSub);
    $("#avatarBtn").classList.toggle("hidden", isSub);
    $("#logoBtn").classList.toggle("hidden", !isSub);
    const tabOf = isSub ? "home" : view;
    $$(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tabOf));
    window.scrollTo(0, 0);
    requestAnimationFrame(function () { window.scrollTo(0, 0); });
    if (!(opts && opts.replace)) {
      try { history.pushState({ view: view }, "", "#" + view); } catch (e) {}
    }
    if (view === "home") renderHome();
    if (view === "devices") renderDevices();
    if (view === "speed") renderSpeed();
    if (view === "security") renderSecurity();
    if (view === "consumption") { renderConsumption(); fetchPhone().then(function () { if (current === "consumption") renderConsumption(); }); }
    if (view === "settings") renderSettings();
    if (view === "account") renderAccount();
  }

  window.addEventListener("popstate", (e) => {
    const v = (e.state && e.state.view) || (location.hash || "#home").slice(1);
    show(TITLES[v] ? v : "home", { replace: true });
  });

  /* ---------- network info ---------- */
  const net = { ip: null, meta: null, at: 0, type: null, asn: null };
  function connType() {
    const c = navigator.connection || {};
    if (c.type) return c.type;
    if (c.effectiveType) return "4g";
    return navigator.onLine ? "online" : "none";
  }
  async function fetchNetInfo(force) {
    if (!navigator.onLine) return;
    if (!force && net.ip && Date.now() - net.at < 5 * 60 * 1000) return;
    try {
      const r = await fetch("https://speed.cloudflare.com/meta", { cache: "no-store" });
      const j = await r.json();
      net.meta = j;
      net.ip = j.clientIp || null;
      net.asn = j.asn || null;
      net.at = Date.now();
    } catch (e) {
      try {
        const r2 = await fetch("https://api.ipify.org?format=json", { cache: "no-store" });
        const j2 = await r2.json();
        net.ip = j2.ip || null;
        net.at = Date.now();
      } catch (e2) {}
    }
  }

  /* ---------- home ---------- */
  function gaugeSmall(pct) {
    const r = 26, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(1, pct)));
    return (
      '<svg viewBox="0 0 64 34" preserveAspectRatio="xMidYMid meet">' +
      '<path d="M6 30a26 26 0 0 1 52 0" fill="none" stroke="var(--line)" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M6 30a26 26 0 0 1 52 0" fill="none" stroke="var(--teal)" stroke-width="6" stroke-linecap="round" stroke-dasharray="' +
      (c / 2).toFixed(1) + '" stroke-dashoffset="' + ((c / 2) * (1 - Math.max(0, Math.min(1, pct)))).toFixed(1) + '"/>' +
      "</svg>"
    );
  }

  function routerArt() {
    return '<svg viewBox="0 0 120 100" aria-hidden="true">' +
      '<defs><linearGradient id="rg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--navy)"/><stop offset="1" stop-color="#28527c"/></linearGradient></defs>' +
      '<path d="M24 30a42 42 0 0 1 72 0" fill="none" stroke="var(--teal)" stroke-width="4.5" stroke-linecap="round" opacity=".35"/>' +
      '<path d="M36 44a30 30 0 0 1 48 0" fill="none" stroke="var(--teal)" stroke-width="4.5" stroke-linecap="round" opacity=".6"/>' +
      '<path d="M48 57a17 17 0 0 1 24 0" fill="none" stroke="var(--teal)" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M52 62v10M68 62v10" stroke="url(#rg1)" stroke-width="5" stroke-linecap="round"/>' +
      '<rect x="22" y="70" width="76" height="24" rx="8" fill="url(#rg1)"/>' +
      '<circle cx="36" cy="82" r="2.8" fill="var(--teal)"/><circle cx="47" cy="82" r="2.8" fill="#8fd3c4"/>' +
      '<circle cx="58" cy="82" r="2.8" fill="#8fd3c4" opacity=".55"/>' +
      '</svg>';
  }

  function renderHome() {
    const online = navigator.onLine;
    $("#heroArt").innerHTML = routerArt();
    $("#netIco").innerHTML = ICONS.wifi;
    const st = $("#netState");
    st.classList.toggle("off", !online);
    st.querySelector("span").textContent = online ? "متصل" : "غير متصل";
    const c = navigator.connection || {};
    let sub = online ? "متصل بالإنترنت" : "مفيش اتصال بالإنترنت";
    if (online && c.effectiveType) sub += " · " + c.effectiveType.toUpperCase();
    $("#netStateSub").textContent = sub;

    const phHome = phoneRecord();
    const phoneSsid = phHome && phHome.fresh && phHome.hasSsid ? String(phHome.rec.ssid) : "";
    const shownSsid = phoneSsid || S.network.ssid || "";
    $("#netName").textContent = shownSsid || "لم تُحدَّد";
    $("#netEditHint").textContent = phoneSsid ? "من الموبايل · " + fmtDate(phHome.at) : S.network.ssid ? "اضغط للتعديل" : "اضغط لتكتب الاسم";
    const cs = $("#consSub");
    if (cs) {
      const pi = planInfo();
      cs.textContent = pi.quota ? num(pi.used, 1) + " من " + num(pi.quota, 0) + " GB · باقي " + pi.daysLeft + " يوم" : "باقة الشهر واستهلاك التطبيق";
    }
    $("#devCount").textContent = S.devices.length;

    const last = S.tests[0];
    $("#homeSpeed").textContent = last ? num(last.down, 1) : "—";
    $("#homeGauge").innerHTML = gaugeSmall(last ? Math.min(1, last.down / 100) : 0);
    $("#homeIp").textContent = net.ip || "—";
    $("#ipHint").textContent = net.ip
      ? "عنوانك على الإنترنت. العنوان المحلي (192.168.x.x) بيخفيه المتصفح."
      : navigator.onLine
      ? "جارٍ جلب العنوان…"
      : "محتاج نت عشان يظهر.";

    renderHostCard();
    renderRouterCard();
    paintIcons();
  }

  function renderHostCard() {
    const box = $("#hostCard");
    if (!box) return;
    const m = net.meta || {};
    const isp = m.asOrganization || m.asnOrganization || "";
    const city = m.city || "";
    const country = m.country || "";
    const place = city && country ? city + " · " + country : city || country || "";
    const head =
      '<div class="host-head"><span class="row-ico">' + ICONS.globe + "</span>" +
      '<div class="row-txt"><b>الشبكة اللي انت عليها</b><span class="ar">مزوّد النت والمكان من فحص عنوانك</span></div>' +
      '<button class="mini-btn" type="button" id="hostRefresh" aria-label="تحديث">' + ICONS.refresh + "</button></div>";
    if (!net.ip) {
      box.innerHTML = head + '<p class="host-empty">' + (navigator.onLine ? "بنجيب بيانات الشبكة…" : "مش متاح من غير نت.") + "</p>";
      const rb = $("#hostRefresh");
      if (rb) rb.onclick = () => fetchNetInfo(true).then(() => renderHome());
      return;
    }
    box.innerHTML =
      head +
      '<div class="host-row"><span class="k">مزوّد الخدمة</span><span class="v">' + (isp ? esc(isp) : "غير معروف") + "</span></div>" +
      '<div class="host-row"><span class="k">المدينة</span><span class="v">' + (place ? esc(place) : "غير معروف") + "</span></div>" +
      '<div class="host-row"><span class="k">عنوان IP العام</span><span class="v">' + esc(net.ip) + "</span>" +
      '<button class="mini-btn" type="button" id="hostCopy" aria-label="نسخ">' + ICONS.copy + "</button></div>" +
      (net.asn ? '<div class="host-row"><span class="k">ASN</span><span class="v">' + esc(net.asn) + "</span></div>" : "");
    const cb = $("#hostCopy");
    if (cb) cb.onclick = async () => {
      try { await navigator.clipboard.writeText(net.ip); toast("اتنسخ: " + net.ip); } catch (e) { toast("النسخ مش مسموح"); }
    };
    const rb = $("#hostRefresh");
    if (rb) rb.onclick = () => { net.at = 0; fetchNetInfo(true).then(() => renderHome()); };
  }

  function renderRouterCard() {
    const box = $("#routerCard");
    if (!box) return;
    const r = S.routers[0];
    if (!r) {
      box.innerHTML =
        '<div class="rc-head"><span class="row-ico">' + ICONS.search + "</span>" +
        '<div class="row-txt"><b>الراوتر</b><span class="ar">لسه مش معروف</span></div></div>' +
        '<p class="hint">التطبيق يقدر يعرف عنوان الراوتر اللي انت عليه ويحفظه، بعد كده تفتح صفحته بضغطة.</p>' +
        '<button class="btn soft block" type="button" id="detectBtn">' + ICONS.search + "تعرّف على الراوتر</button>";
      const b = $("#detectBtn");
      if (b) b.onclick = () => openSheet("detect");
      return;
    }
    box.innerHTML =
      '<div class="rc-head"><span class="row-ico">' + ICONS.router + "</span>" +
      '<div class="row-txt"><b>' + esc(r.label || "راوتر") + "</b><span>" + esc(r.url) + "</span></div>" +
      '<button class="mini-btn" type="button" id="routerInfoBtn" aria-label="تفاصيل">' + ICONS.info + "</button></div>" +
      (r.brand ? '<p class="hint">النوع: ' + esc(r.brand) + (r.model ? " · " + esc(r.model) : "") + "</p>" : "") +
      '<a class="btn primary block" id="openRouterLink" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + ICONS.globe + "افتح صفحة الراوتر</a>";
    const info = $("#routerInfoBtn");
    if (info) info.onclick = () => openSheet("routers");
  }

  /* ---------- devices ---------- */
  const DEV_TYPES = { phone: "هاتف", laptop: "لابتوب", tv: "تليفزيون", tablet: "تابلت", other: "جهاز" };
  function devIcon(t) {
    return ICONS[t] || ICONS.other || ICONS.devices;
  }
  function renderDevices() {
    const list = $("#deviceList");
    const blocked = S.devices.filter((d) => d.blocked);
    const active = S.devices.filter((d) => !d.blocked);
    $("#devIntro").innerHTML =
      '<div class="soft-ico">' + ICONS.info + "</div><div><b>المتصفح مش قادر يقرأ قائمة أجهزة الراوتر</b>" +
      "<p>الأجهزة اللي تضيفها هنا محفوظة على جهازك كسجل للشبكة. الحظر الفعلي بيتعمل من صفحة الراوتر.</p></div>";

    if (!active.length) {
      list.innerHTML =
        '<div class="empty"><b>مفيش أجهزة مسجّلة</b>ضيف الأجهزة اللي على شبكتك بأسمائها وعناوينها، وتقدر تعلّم أي واحد محظور.</div>';
    } else {
      list.innerHTML = active
        .map(
          (d) =>
            '<div class="row-card" data-dev="' + d.id + '">' +
            '<span class="row-ico">' + devIcon(d.type) + "</span>" +
            '<div class="row-txt"><b>' + esc(d.name) + "</b><span>" + esc(d.ip || DEV_TYPES[d.type] || "") + "</span></div>" +
            '<div class="row-act"><button class="block-btn" data-block="' + d.id + '">حظر</button>' +
            '<button class="mini-btn" data-edit="' + d.id + '" aria-label="تعديل">' + ICONS.edit + "</button></div></div>"
        )
        .join("");
    }

    $("#blockedHead").hidden = !blocked.length;
    $("#blockedList").innerHTML = blocked
      .map(
        (d) =>
          '<div class="row-card">' +
          '<span class="row-ico" style="color:var(--danger);background:color-mix(in srgb,var(--danger) 12%,transparent)">' + devIcon(d.type) + "</span>" +
          '<div class="row-txt"><b>' + esc(d.name) + "</b><span>" + esc(d.ip || "") + "</span></div>" +
          '<div class="row-act"><button class="block-btn on" data-unblock="' + d.id + '">إلغاء الحظر</button></div></div>'
      )
      .join("");

    $$("[data-block]").forEach((b) => (b.onclick = () => toggleBlock(b.dataset.block, true)));
    $$("[data-unblock]").forEach((b) => (b.onclick = () => toggleBlock(b.dataset.unblock, false)));
    $$("[data-edit]").forEach((b) => (b.onclick = () => deviceSheet(b.dataset.edit)));
    paintIcons($("#v-devices"));
  }
  function toggleBlock(id, on) {
    const d = S.devices.find((x) => x.id === id);
    if (!d) return;
    d.blocked = on;
    save();
    renderDevices();
    renderHome();
    toast(on ? "اتعلّم كمحظور في التطبيق — الحظر الفعلي من صفحة الراوتر" : "اتشال من قائمة الحظر");
  }

  /* ---------- placeholders filled in part 2 ---------- */
  const RENDER_HOOKS = {};
  window.__RM = { S: S, save: save, toast: toast, $: $, $$: $$, esc: esc, num: num, ICONS: ICONS, uid: uid, show: show, net: net, fetchNetInfo: fetchNetInfo, paintIcons: paintIcons, fmtDate: fmtDate, applyTheme: applyTheme, openSheet: function (n) { if (RENDER_HOOKS.sheet) RENDER_HOOKS.sheet(n); } };

  // stubs replaced below
  function renderSpeed() { if (RENDER_HOOKS.speed) RENDER_HOOKS.speed(); }
  function renderSecurity() { if (RENDER_HOOKS.security) RENDER_HOOKS.security(); }
  function renderSettings() { if (RENDER_HOOKS.settings) RENDER_HOOKS.settings(); }
  function renderAccount() { if (RENDER_HOOKS.account) RENDER_HOOKS.account(); }
  function openSheet(n) { if (RENDER_HOOKS.sheet) RENDER_HOOKS.sheet(n); }
  function deviceSheet(id) { if (RENDER_HOOKS.deviceSheet) RENDER_HOOKS.deviceSheet(id); }

  /* ---------- global events ---------- */
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) { show(go.dataset.go); return; }
    const tab = e.target.closest(".tab");
    if (tab) { show(tab.dataset.tab); return; }
    const sh = e.target.closest("[data-sheet]");
    if (sh) { openSheet(sh.dataset.sheet); return; }
  });
  $("#backBtn").onclick = () => history.back();
  $("#logoBtn").onclick = () => show("home");
  $("#avatarBtn").onclick = () => show("account");
  $("#bellBtn").onclick = () => openSheet("notify");
  $("#devCountBtn").onclick = () => show("devices");
  $("#addDeviceBtn").onclick = () => deviceSheet(null);
  $("#copyIpBtn").innerHTML = ICONS.copy;
  $("#copyIpBtn").onclick = async () => {
    if (!net.ip) return toast("مفيش عنوان لسه");
    try { await navigator.clipboard.writeText(net.ip); toast("اتنسخ: " + net.ip); }
    catch (e) { toast("النسخ مش مسموح — العنوان: " + net.ip); }
  };
  window.addEventListener("online", () => { renderHome(); toast("رجع الاتصال"); });
  window.addEventListener("offline", () => { renderHome(); toast("الاتصال اتقطع"); });
  window.addEventListener("scroll", () => {
    $("#appbar").classList.toggle("scrolled", window.scrollY > 4);
  }, { passive: true });

  window.__RM.renderHome = renderHome;
  window.__RM.renderDevices = renderDevices;
  window.__RM.renderRouterCard = renderRouterCard;
  window.__RM.hooks = RENDER_HOOKS;

  /* __PART2__ */

  /* ================= SPEED TEST ================= */
  const CF = "https://speed.cloudflare.com";
  let speedRunning = false;

  function drawGauge(value, max) {
    const pct = Math.max(0, Math.min(1, (value || 0) / (max || 100)));
    const d = "M34 152 A88 88 0 1 1 186 152";
    $("#gaugeWrap").innerHTML =
      '<svg viewBox="0 0 220 170">' +
      '<defs><linearGradient id="gGrad" x1="0" y1="1" x2="1" y2="0">' +
      '<stop offset="0" stop-color="var(--teal-d)"/><stop offset="1" stop-color="var(--teal)"/></linearGradient></defs>' +
      '<path d="' + d + '" fill="none" stroke="var(--line)" stroke-width="14" stroke-linecap="round" pathLength="100"/>' +
      '<path id="gArc" d="' + d + '" fill="none" stroke="url(#gGrad)" stroke-width="14" stroke-linecap="round" pathLength="100" ' +
      'stroke-dasharray="100" stroke-dashoffset="' + (100 - pct * 100).toFixed(2) + '"/>' +
      "</svg>" +
      '<div class="gauge-center"><b id="gVal">' + (value ? (value >= 100 ? Math.round(value) : value.toFixed(1)) : "—") + '</b><span>Mbps</span></div>';
  }

  function setGauge(v) {
    const pct = Math.max(0, Math.min(1, (v || 0) / 100));
    const arc = $("#gArc"), val = $("#gVal");
    if (arc) arc.setAttribute("stroke-dashoffset", (100 - pct * 100).toFixed(2));
    if (val) val.textContent = v ? (v >= 100 ? Math.round(v) : v.toFixed(1)) : "—";
  }

  function renderSpeed() {
    const last = S.tests[0];
    if (!$("#gArc")) drawGauge(last ? last.down : 0, Math.max(100, last ? last.down : 100));
    else setGauge(last ? last.down : 0);
    $("#mDown").textContent = last ? num(last.down, 1) : "—";
    $("#mPing").textContent = last ? num(last.ping, 0) : "—";
    $("#mUp").textContent = last ? num(last.up, 1) : "—";
    if (!speedRunning) $("#speedStatus").innerHTML = last ? 'آخر قياس <span dir="ltr">' + fmtDate(last.at) + "</span>" : "اضغط «ابدأ الاختبار»";

    const sec = S.sec.state;
    const chip = $("#secChip");
    chip.className = "chip" + (sec === "ok" ? "" : sec === "warn" ? " warn" : sec === "bad" ? " bad" : " muted");
    chip.textContent = sec === "ok" ? "الاتصال مشفّر" : sec === "warn" ? "فيه ملاحظة" : sec === "bad" ? "غير آمن" : "لم يُفحص";
    $("#secLine").innerHTML = S.sec.at ? 'آخر فحص <span dir="ltr">' + fmtDate(S.sec.at) + "</span>" : "بيتفحص تلقائيًا لما تفتح الصفحة.";

    const hist = S.tests.slice(0, 6);
    $("#histHead").hidden = !hist.length;
    $("#testHistory").innerHTML = hist
      .map(
        (t) =>
          '<div class="row-card"><span class="row-ico">' + ICONS.speed + "</span>" +
          '<div class="row-txt"><b dir="ltr">' + num(t.down, 1) + " / " + num(t.up, 1) + ' Mbps</b><span class="ar">بينغ ' + num(t.ping, 0) + ' ms · <span dir="ltr">' + fmtDate(t.at) + "</span></span></div></div>"
      )
      .join("");
    paintIcons($("#v-speed"));
  }

  async function measurePing() {
    const vals = [];
    for (let i = 0; i < 5; i++) {
      const t0 = performance.now();
      try {
        await fetch(CF + "/__down?bytes=0&r=" + Math.random(), { cache: "no-store" });
        vals.push(performance.now() - t0);
      } catch (e) {}
    }
    if (!vals.length) return null;
    vals.sort((a, b) => a - b);
    return { min: vals[0], med: vals[Math.floor(vals.length / 2)] };
  }

  async function measureDownload(bytes, onLive) {
    const t0 = performance.now();
    const res = await fetch(CF + "/__down?bytes=" + bytes + "&r=" + Math.random(), { cache: "no-store" });
    if (!res.body || !res.body.getReader) {
      const buf = await res.arrayBuffer();
      const dt = performance.now() - t0;
      return (buf.byteLength * 8) / (dt / 1000) / 1e6;
    }
    const reader = res.body.getReader();
    let got = 0, last = t0;
    for (;;) {
      const r = await reader.read();
      if (r.done) break;
      got += r.value.length;
      const now = performance.now();
      if (now - last > 180) {
        onLive((got * 8) / ((now - t0) / 1000) / 1e6);
        last = now;
      }
    }
    const dt = performance.now() - t0;
    return (got * 8) / (dt / 1000) / 1e6;
  }

  function measureUpload(bytes, onLive) {
    return new Promise((resolve, reject) => {
      const x = new XMLHttpRequest();
      const t0 = performance.now();
      x.open("POST", CF + "/__up", true);
      x.upload.onprogress = (e) => {
        const dt = performance.now() - t0;
        if (dt > 150 && e.loaded) onLive((e.loaded * 8) / (dt / 1000) / 1e6);
      };
      x.onload = () => resolve((bytes * 8) / ((performance.now() - t0) / 1000) / 1e6);
      x.onerror = () => reject(new Error("upload failed"));
      x.ontimeout = () => reject(new Error("upload timeout"));
      x.timeout = 20000;
      x.send(new Uint8Array(bytes));
    });
  }

  async function runSpeedTest() {
    if (speedRunning) return;
    if (!navigator.onLine) { toast("مفيش اتصال بالإنترنت"); return; }
    speedRunning = true;
    const btn = $("#startTestBtn"), lbl = $("#startTestLbl");
    btn.disabled = true;
    lbl.textContent = "بيقس…";
    $("#mDown").textContent = "—";
    $("#mUp").textContent = "—";
    $("#mPing").textContent = "—";
    setGauge(0);
    try {
      $("#speedStatus").textContent = "بنقيس البينغ…";
      const ping = await measurePing();
      if (ping) $("#mPing").textContent = num(ping.min, 0);

      $("#speedStatus").textContent = "بنقيس التنزيل…";
      const d1 = await measureDownload(6 * 1024 * 1024, setGauge);
      const d2 = await measureDownload(10 * 1024 * 1024, setGauge);
      const down = Math.max(d1, d2);
      setGauge(down);
      $("#mDown").textContent = num(down, 1);

      $("#speedStatus").textContent = "بنقيس الرفع…";
      let up = 0;
      try {
        const u1 = await measureUpload(1.2 * 1024 * 1024, () => {});
        const u2 = await measureUpload(2.2 * 1024 * 1024, () => {});
        up = Math.max(u1, u2);
      } catch (e) {}
      $("#mUp").textContent = up ? num(up, 1) : "—";

      const rec = { id: uid(), at: Date.now(), down: +down.toFixed(2), up: +up.toFixed(2), ping: ping ? +ping.min.toFixed(1) : null };
      S.tests.unshift(rec);
      S.tests = S.tests.slice(0, 20);
      save();
      $("#speedStatus").innerHTML = 'خلص في <span dir="ltr">' + new Date(rec.at).toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" }) + "</span>";
      renderSpeed();
      renderHome();
    } catch (e) {
      $("#speedStatus").textContent = "القياس فشل: " + (e && e.message ? e.message : "خطأ في الشبكة");
    } finally {
      speedRunning = false;
      btn.disabled = false;
      lbl.textContent = "ابدأ الاختبار";
    }
  }

  /* ================= SECURITY ================= */
  function privateIp(ip) {
    return /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip || "");
  }

  function webrtcLocalIps() {
    return new Promise((resolve) => {
      const ips = [];
      let pc = null;
      try {
        pc = new RTCPeerConnection({ iceServers: [] });
        pc.createDataChannel("x");
        pc.onicecandidate = (e) => {
          if (!e.candidate) return resolve(ips);
          const m = (e.candidate.candidate || "").match(/(\d{1,3}(?:\.\d{1,3}){3})/);
          if (m && ips.indexOf(m[1]) < 0) ips.push(m[1]);
        };
        pc.createOffer().then((o) => pc.setLocalDescription(o)).catch(() => resolve(ips));
      } catch (e) {
        return resolve(ips);
      }
      setTimeout(() => { try { pc && pc.close(); } catch (e) {} resolve(ips); }, 2600);
    });
  }

  async function runSecurityChecks() {
    const out = [];
    const secure = window.isSecureContext && location.protocol === "https:";
    out.push({
      key: "tls",
      state: secure ? "ok" : "bad",
      title: "الاتصال بينك وبين التطبيق مشفّر",
      text: secure ? "الصفحة بتفتح على HTTPS، فمفيش حد على الشبكة يقدر يقرا اللي بيمر." : "الصفحة مش على HTTPS. افتحها من لينك https.",
    });

    await fetchNetInfo();
    out.push({
      key: "ip",
      state: net.ip ? "info" : "unknown",
      title: "عنوانك العام ظاهر للمواقع",
      text: net.ip ? "عنوانك على الإنترنت " + net.ip + (net.meta && net.meta.asOrganization ? " (" + net.meta.asOrganization + ")" : "") + ". ده طبيعي — كل موقع بيشوفه." : "معرفناش نجيبه دلوقتي.",
    });

    const ips = await webrtcLocalIps();
    const priv = ips.filter(privateIp);
    out.push({
      key: "rtc",
      state: priv.length ? "warn" : "ok",
      title: "تسريب عنوان الجهاز عبر WebRTC",
      text: priv.length
        ? "المتصفح سرّب عنوان محلي: " + priv.join(", ") + ". المواقع تقدر تعرفه."
        : "المتصفح مش بيسرّب عنوانك المحلي (بيستخدم أسماء مخفية).",
    });

    const c = navigator.connection || {};
    out.push({
      key: "conn",
      state: "info",
      title: "نوع الاتصال اللي المتصفح شايفه",
      text: (c.type ? "النوع: " + c.type : "النوع مش متاح") + (c.effectiveType ? " · السرعة التقديرية: " + c.effectiveType.toUpperCase() : "") + (c.downlink ? " · ~" + c.downlink + " Mbps" : "") + (c.saveData ? " · وضع توفير البيانات شغال" : ""),
    });

    out.push({
      key: "perm",
      state: "ok",
      title: "التطبيق مش بياخد صلاحيات زيادة",
      text: "مفيش كاميرا ولا مايك ولا موقع. الصلاحية الوحيدة اللي ممكن يطلبها هي التنبيهات، وانت اللي بتفعّلها.",
    });

    const bad = out.some((x) => x.state === "bad");
    const warn = out.some((x) => x.state === "warn");
    S.sec = { at: Date.now(), state: bad ? "bad" : warn ? "warn" : "ok", results: out };
    save();
    return out;
  }

  const ROUTER_CHECKS = [
    { title: "كلمة مرور الواي فاي", text: "قوتها ونوعها مش بيتقروا من المتصفح. شوفها في صفحة الراوتر ← Wireless ← Security." },
    { title: "نوع التشفير (WPA2/WPA3)", text: "لازم يكون WPA2 أو WPA3، مش WEP ولا مفتوح. بيتظبط من صفحة الراوتر." },
    { title: "تحديث نظام الراوتر", text: "التحديث بيتعمل من صفحة الراوتر ← Administration/Firmware." },
    { title: "الأجهزة المتصلة فعلاً", text: "قائمة الأجهزة الحقيقية عند الراوتر نفسه (Attached Devices / DHCP Client List)." },
    { title: "حظر جهاز من الشبكة", text: "بيتعمل من صفحة الراوتر (MAC Filter / Block). التطبيق بيسجل الحظر اللي انت عايزه بس." },
  ];

  function renderSecurity() {
    const res = (S.sec && S.sec.results) || null;
    const st = S.sec.state;
    $("#secHeroIco").innerHTML = ICONS[st === "bad" ? "alert" : "shield"];
    $("#secHeroTitle").textContent = st === "bad" ? "فيه حاجة محتاجة تظبيط" : st === "warn" ? "الاتصال مشفّر مع ملاحظة" : st === "ok" ? "الاتصال مشفّر" : "فحص أمان الشبكة";
    $("#secHeroSub").innerHTML = S.sec.at ? 'آخر فحص <span dir="ltr">' + fmtDate(S.sec.at) + "</span>" : "بيتفحص اللي المتصفح يقدر يشوفه فعلاً.";

    if (!res) {
      $("#secChecks").innerHTML = '<div class="empty"><b>لسه مفيش فحص</b>اضغط «إعادة الفحص».</div>';
    } else {
      $("#secChecks").innerHTML = res
        .map(
          (r) =>
            '<div class="check-card"><span class="check-ico ' + (r.state === "ok" ? "" : r.state === "warn" ? "warn" : r.state === "bad" ? "bad" : "muted") + '">' +
            ICONS[r.state === "ok" ? "check" : r.state === "info" ? "info" : "alert"] + "</span>" +
            '<div class="check-txt"><b>' + esc(r.title) + "</b><p>" + esc(r.text) + "</p></div></div>"
        )
        .join("");
    }
    $("#secRouter").innerHTML = ROUTER_CHECKS.map(
      (r) =>
        '<div class="check-card"><span class="check-ico muted">' + ICONS.lock + "</span>" +
        '<div class="check-txt"><b>' + esc(r.title) + '</b><p>' + esc(r.text) + '</p><span class="chip muted">محتاج صلاحية الراوتر</span></div></div>'
    ).join("");
    paintIcons($("#v-security"));
  }

  /* ================= ROUTER DETECTION ================= */
  const GATEWAYS = ["192.168.1.1", "192.168.0.1", "192.168.1.254", "192.168.0.254", "10.0.0.1", "192.168.8.1", "192.168.100.1", "192.168.2.1"];

  function probeHost(host, ms) {
    return new Promise((resolve) => {
      const t0 = performance.now();
      let done = false;
      const finish = (state) => {
        if (done) return;
        done = true;
        resolve({ host: host, state: state, ms: Math.round(performance.now() - t0) });
      };
      let ctrl = null;
      try {
        ctrl = new AbortController();
        const to = setTimeout(() => { try { ctrl.abort(); } catch (e) {} finish("timeout"); }, ms);
        fetch("http://" + host + "/", { mode: "no-cors", cache: "no-store", signal: ctrl.signal })
          .then(() => { clearTimeout(to); finish("open"); })
          .catch((e) => { clearTimeout(to); finish(e && e.name === "AbortError" ? "timeout" : "blocked"); });
      } catch (e) {
        finish("blocked");
      }
    });
  }

  async function detectRouter(onStep) {
    onStep("بنشوف عنوان جهازك على الشبكة…");
    const ips = await webrtcLocalIps();
    const cands = [];
    ips.filter(privateIp).forEach((ip) => {
      const p = ip.split(".");
      cands.push(p[0] + "." + p[1] + "." + p[2] + ".1");
      cands.push(p[0] + "." + p[1] + "." + p[2] + ".254");
    });
    GATEWAYS.forEach((g) => cands.push(g));
    const list = cands.filter((v, i) => cands.indexOf(v) === i);

    onStep("بنشوف " + list.length + " عنوان معتاد…");
    const results = await Promise.all(list.map((h) => probeHost(h, 1700)));
    const open = results.filter((r) => r.state === "open");
    const blocked = results.filter((r) => r.state === "blocked").length;
    return { localIps: ips, results: results, open: open, blockedAll: blocked === results.length && open.length === 0 };
  }

  /* ================= SETTINGS ================= */
  function renderSettings() {
    applyTheme();
    $("#routersSub").textContent = S.routers.length ? S.routers.length + " راوتر محفوظ" : "لسه مفيش راوتر محفوظ";
    $("#detectSub").textContent = S.routers[0] ? "آخر عنوان: " + S.routers[0].url.replace(/^https?:\/\//, "") : "يعرف عنوان الراوتر اللي انت عليه";
    $("#scheduleSub").textContent = S.schedules.length ? S.schedules.length + " موعد محفوظ" : "أوقات قطع وإعادة تشغيل";
    $("#verLbl").textContent = APP_VERSION;
    $("#notifyToggle").setAttribute("aria-checked", S.settings.notify && "Notification" in window && Notification.permission === "granted" ? "true" : "false");
    paintIcons($("#v-settings"));
  }

  $("#darkToggle").onclick = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    S.settings.theme = dark ? "light" : "dark";
    save(); applyTheme();
  };
  $("#sysToggle").onclick = () => {
    S.settings.theme = S.settings.theme === "system" ? (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light") : "system";
    save(); applyTheme();
    toast(S.settings.theme === "system" ? "بيتبع وضع الموبايل" : "الوضع ثابت");
  };
  $("#notifyToggle").onclick = async () => {
    if (!("Notification" in window)) return toast("المتصفح ده مش بيدعم التنبيهات");
    if (Notification.permission === "granted" && S.settings.notify) {
      S.settings.notify = false; save(); renderSettings(); return toast("التنبيهات اتقفلت");
    }
    const p = await Notification.requestPermission();
    if (p === "granted") {
      S.settings.notify = true; save(); renderSettings();
      new Notification("راوتر", { body: "التنبيهات شغالة", icon: "icon-192.png" });
    } else {
      toast("المتصفح رفض التنبيهات — فعّلها من إعدادات الموقع");
    }
  };
  $("#checkUpdateBtn").onclick = async () => {
    const h = $("#updHint");
    h.textContent = "بيشوف…";
    try {
      const r = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
      const j = await r.json();
      if (j.version && j.version !== APP_VERSION) {
        h.textContent = "فيه نسخة أحدث (" + j.version + "). اقفل التطبيق وافتحه تاني.";
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) reg.update();
      } else {
        h.textContent = "انت على آخر نسخة (" + APP_VERSION + ").";
      }
    } catch (e) {
      h.textContent = "معرفناش نتأكد — اتأكد من النت.";
    }
  };

  /* ================= ACCOUNT ================= */
  function renderAccount() {
    $("#profName").textContent = S.profile.name || "مستخدم التطبيق";
    $("#profAva").innerHTML = S.profile.name ? esc(S.profile.name.trim().slice(0, 1)) : ICONS.account;
    $("#profAva").style.fontSize = S.profile.name ? "" : "0";
    const bytes = new Blob([JSON.stringify(S)]).size;
    const boxes = [
      [S.devices.length, "جهاز مسجّل"],
      [S.routers.length, "راوتر محفوظ"],
      [S.tests.length, "قياس سرعة"],
      [(bytes / 1024).toFixed(1) + " KB", "حجم البيانات"],
    ];
    $("#statsGrid").innerHTML = boxes.map((b) => '<div class="stat-box"><b>' + b[0] + "</b><span>" + b[1] + "</span></div>").join("");
    const ib = $("#installBtn"), ih = $("#installHint");
    const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    if (ib) ib.classList.toggle("hidden", !installEvt || standalone);
    if (ih) ih.classList.toggle("hidden", !!standalone || !!installEvt);
    if (ih) $("#installHintTxt").textContent = /iPhone|iPad|iPod/.test(navigator.userAgent)
      ? "من سفاري: زرار المشاركة ← «إضافة إلى الشاشة الرئيسية»."
      : "من كروم: النقط التلاتة ← «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».";
    paintIcons($("#v-account"));
  }

  /* ================= SHEETS ================= */
  function sheetOpen(title, html, after) {
    $("#sheetTitle").textContent = title;
    $("#sheetBody").innerHTML = html;
    $("#sheet").hidden = false;
    $("#scrim").hidden = false;
    document.body.style.overflow = "hidden";
    paintIcons($("#sheetBody"));
    if (after) after();
  }
  function sheetClose() {
    $("#sheet").hidden = true;
    $("#scrim").hidden = true;
    document.body.style.overflow = "";
  }
  $("#sheetClose").onclick = sheetClose;
  $("#scrim").onclick = sheetClose;

  function routerLinkBtn() {
    const r = S.routers[0];
    return r ? '<a class="btn primary block" href="' + esc(r.url) + '" target="_blank" rel="noopener">' + ICONS.globe + "افتح صفحة الراوتر</a>" : "";
  }
  function noRouterNote() {
    return S.routers[0] ? "" : '<div class="note-box">لسه مفيش راوتر محفوظ. اضغط «تعرّف على الراوتر» في الإعدادات عشان تعرف عنوانه.</div>';
  }

  function openSheet(name) {
    if (name === "detect") return sheetDetect();
    if (name === "routers") return sheetRouters();
    if (name === "wifi") return sheetWifi();
    if (name === "ssid") return sheetSsid();
    if (name === "phone") return sheetPhone();
    if (name === "plan") return sheetPlan();
    if (name === "rename") return sheetRename();
    if (name === "password") return sheetPassword();
    if (name === "signal") return sheetSignal();
    if (name === "reboot") return sheetReboot();
    if (name === "schedule") return sheetSchedule();
    if (name === "backup") return sheetBackup();
    if (name === "about") return sheetAbout();
    if (name === "profile") return sheetProfile();
    if (name === "notify") return sheetNotify();
    if (name === "wipe") return sheetWipe();
  }

  /* ---- detect ---- */
  function sheetDetect() {
    sheetOpen(
      "تعرّف على الراوتر",
      '<div class="note-box">بندوّر على عنوان الراوتر على شبكتك: بنجيب عنوان جهازك من المتصفح (لو سمح)، ونشوف بوابة الشبكة والعناوين المعتادة. المتصفح مش بيقدر يقرا صفحة الراوتر نفسها، فالنوع والموديل بيتسجّلوا لما انت تكتبهم.</div>' +
        '<button class="btn primary block" type="button" id="detectRun">' + ICONS.search + "ابدأ التعرف</button>" +
        '<div id="detectOut"></div>' +
        '<div class="field"><label>أو اكتب عنوان الراوتر بنفسك</label><input id="manualUrl" inputmode="url" placeholder="192.168.1.1" dir="ltr"><div class="sub">زي 192.168.1.1 أو 192.168.0.1 أو routerlogin.net</div></div>' +
        '<button class="btn soft block" type="button" id="saveManual">احفظ العنوان ده كراوتر</button>',
      () => {
        $("#detectRun").onclick = async () => {
          const out = $("#detectOut");
          const btn = $("#detectRun");
          btn.disabled = true;
          out.innerHTML = '<p class="hint">بنشوف…</p>';
          const r = await detectRouter((msg) => { out.innerHTML = '<p class="hint">' + esc(msg) + "</p>"; });
          btn.disabled = false;
          renderDetectResult(r);
        };
        $("#saveManual").onclick = () => {
          let v = ($("#manualUrl").value || "").trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
          if (!v) return toast("اكتب العنوان");
          if (!/^[a-zA-Z0-9.-]+(:\d+)?$/.test(v)) return toast("العنوان مش صحيح");
          saveRouter("http://" + v, "manual");
        };
      }
    );
  }

  function renderDetectResult(r) {
    const out = $("#detectOut");
    if (!out) return;
    let h = "";
    if (r.open.length) {
      h += '<div class="note-box">لقيت جهاز بيستجيب على <b dir="ltr">' + esc(r.open[0].host) + "</b>. غالبًا ده الراوتر.</div>";
      h += r.open
        .slice(0, 3)
        .map(
          (o) =>
            '<div class="sheet-item"><div class="t"><b dir="ltr">http://' + esc(o.host) + '</b><span>' + o.ms + " ms</span></div>" +
            '<a class="btn tiny soft" href="http://' + esc(o.host) + '/" target="_blank" rel="noopener">افتح</a>' +
            '<button class="btn tiny primary" type="button" data-savehost="' + esc(o.host) + '">هو ده</button></div>'
        )
        .join("");
    } else if (r.blockedAll) {
      h += '<div class="note-box warn">المتصفح منع الفحص: الصفحة آمنة (HTTPS) مش بتقدر تفتح عنوان محلي على الشبكة. جرّب تفتح العناوين دي بنفسك — واحد منهم هيفتح صفحة راوترك.</div>';
      h += r.results
        .slice(0, 6)
        .map(
          (o) =>
            '<div class="sheet-item"><div class="t"><b dir="ltr">' + esc(o.host) + '</b><span>مش مقدرناش نفحصه</span></div>' +
            '<a class="btn tiny soft" href="http://' + esc(o.host) + '/" target="_blank" rel="noopener">افتح</a>' +
            '<button class="btn tiny primary" type="button" data-savehost="' + esc(o.host) + '">هو ده</button></div>'
        )
        .join("");
    } else {
      h += '<div class="note-box warn">مفيش عنوان رد على الفحص. لو راوترك على عنوان مختلف اكتبه تحت.</div>';
      h += r.results
        .slice(0, 6)
        .map(
          (o) =>
            '<div class="sheet-item"><div class="t"><b dir="ltr">' + esc(o.host) + '</b><span>مفيش رد</span></div>' +
            '<a class="btn tiny soft" href="http://' + esc(o.host) + '/" target="_blank" rel="noopener">افتح</a></div>'
        )
        .join("");
    }
    if (r.localIps.length) h += '<p class="hint">عنوان جهازك المحلي اللي المتصفح بان له: <b dir="ltr">' + esc(r.localIps.join(", ")) + "</b></p>";
    out.innerHTML = h;
    $$("[data-savehost]", out).forEach((b) => (b.onclick = () => saveRouter("http://" + b.dataset.savehost, "detect")));
  }

  function saveRouter(url, source) {
    const exists = S.routers.find((r) => r.url === url);
    if (exists) { toast("العنوان محفوظ بالفعل"); sheetClose(); return; }
    const host = url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
    S.routers.unshift({ id: uid(), label: "راوتر " + host, url: url, brand: "", model: "", source: source, addedAt: Date.now() });
    save();
    renderHome(); renderSettings();
    toast("اتحفظ: " + url);
    sheetClose();
  }

  /* ---- saved routers ---- */
  function sheetRouters() {
    const rows = S.routers.length
      ? S.routers
          .map(
            (r) =>
              '<div class="sheet-item"><div class="t"><b>' + esc(r.label) + '</b><span>' + esc(r.url) + (r.brand ? " · " + esc(r.brand) : "") + "</span></div>" +
              '<a class="btn tiny soft" href="' + esc(r.url) + '" target="_blank" rel="noopener">افتح</a>' +
              '<button class="x-btn" type="button" data-delrouter="' + r.id + '">' + ICONS.trash + "</button></div>"
          )
          .join("")
      : '<div class="empty"><b>مفيش راوتر محفوظ</b>ابدأ بـ«تعرّف على الراوتر».</div>';
    sheetOpen(
      "الراوترات المحفوظة",
      rows +
        '<div class="field" style="margin-top:14px"><label>اسم الراوتر / نوعه</label><input id="rBrand" placeholder="مثال: TP-Link Archer C6" value="' + esc((S.routers[0] && S.routers[0].brand) || "") + '"><div class="sub">النوع مش بيتقرا من المتصفح — بيتسجل زي ما تكتبه.</div></div>' +
        '<div class="field"><label>عنوان صفحة الراوتر</label><input id="rUrl" dir="ltr" placeholder="http://192.168.1.1" value="' + esc((S.routers[0] && S.routers[0].url) || "") + '"></div>' +
        '<button class="btn primary block" type="button" id="rSave">حفظ بيانات الراوتر</button>' +
        '<div class="note-box">التطبيق مش بيسجّل باسورد الراوتر ولا بيحاول يدخل مكانك. الدخول بيحصل في صفحة الراوتر نفسها.</div>',
      () => {
        $$("[data-delrouter]").forEach((b) => (b.onclick = () => {
          S.routers = S.routers.filter((r) => r.id !== b.dataset.delrouter);
          save(); renderHome(); renderSettings(); sheetRouters();
        }));
        $("#rSave").onclick = () => {
          let u = ($("#rUrl").value || "").trim();
          const brand = ($("#rBrand").value || "").trim();
          if (!u) return toast("اكتب عنوان الراوتر");
          if (!/^https?:\/\//.test(u)) u = "http://" + u;
          const host = u.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
          if (!/^[a-zA-Z0-9.-]+(:\d+)?$/.test(host)) return toast("العنوان مش صحيح");
          if (S.routers.length) {
            S.routers[0].url = "http://" + host;
            S.routers[0].brand = brand;
            S.routers[0].label = brand || "راوتر " + host;
          } else {
            S.routers.push({ id: uid(), label: brand || "راوتر " + host, url: "http://" + host, brand: brand, model: "", source: "manual", addedAt: Date.now() });
          }
          save(); renderHome(); renderSettings(); sheetClose(); toast("اتحفظ");
        };
      }
    );
  }

  /* ---- wifi / rename / password / reboot ---- */
  const STEPS_NAME = [
    "افتح صفحة الراوتر (الزرار تحت) وسجّل دخولك.",
    "روح لـ Wireless ← Wireless Settings (أو WiFi Settings).",
    "اكتب الاسم الجديد في خانة SSID واحفظ Save.",
    "الراوتر هيعيد التشغيل — هتوصّل الموبايل بالاسم الجديد.",
  ];
  const STEPS_PASS = [
    "افتح صفحة الراوتر وسجّل دخولك.",
    "روح لـ Wireless ← Wireless Security.",
    "اختار WPA2-PSK (أو WPA3 لو متاح) واكتب باسورد 12 حرف على الأقل.",
    "احفظ Save، وبعد كده كل جهاز هيطلب الباسورد الجديد.",
  ];

  function sheetWifi() {
    sheetOpen(
      "إعدادات الواي فاي",
      '<div class="field"><label>اسم شبكتك (محفوظ في التطبيق)</label><input id="ssidIn" placeholder="مثال: Home-WiFi" value="' + esc(S.network.ssid) + '"><div class="sub">ده للعرض جوه التطبيق بس — مش بيغيّر الشبكة.</div></div>' +
        '<button class="btn primary block" type="button" id="ssidSave">حفظ الاسم في التطبيق</button>' +
        noRouterNote() + routerLinkBtn() +
        '<div class="section-head"><h2>تغيير الاسم من الراوتر</h2></div><ol class="steps">' + STEPS_NAME.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol>" +
        '<div class="section-head"><h2>تغيير الباسورد من الراوتر</h2></div><ol class="steps">' + STEPS_PASS.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol>" +
        '<div class="note-box">التطبيق مش بيقدر يغيّر الاسم ولا الباسورد ولا يقراهم — المتصفح ممنوع يفتح صفحة الراوتر ويقراها من موقع تاني.</div>',
      () => {
        $("#ssidSave").onclick = () => {
          S.network.ssid = ($("#ssidIn").value || "").trim();
          save(); renderHome(); sheetClose(); toast("الاسم اتحفظ في التطبيق");
        };
      }
    );
  }

  function sheetSsid() {
    sheetOpen(
      "اسم الشبكة",
      '<div class="note-box">المتصفح مش بيقدر يقرا اسم الواي فاي على أندرويد، فالاسم ده انت اللي بتكتبه وبيتحفظ مع إعداداتك. لو غيّرت الشبكة بعد كده عدّله من هنا.</div>' +
        '<div class="field"><label>اسم شبكتك</label><input id="ssidQuick" placeholder="مثال: Home-WiFi" value="' + esc(S.network.ssid) + '"></div>' +
        '<button class="btn primary block" type="button" id="ssidQuickSave">حفظ الاسم</button>' +
        (S.network.ssid ? '<button class="btn outline block" type="button" id="ssidClear">امسح الاسم</button>' : "") +
        '<p class="hint">نوع الاتصال اللي المتصفح شايفه دلوقتي: ' + esc((navigator.connection && navigator.connection.effectiveType) ? navigator.connection.effectiveType.toUpperCase() : "غير متاح") + " — ده تقدير من المتصفح، مش اسم الشبكة.</p>",
      () => {
        $("#ssidQuickSave").onclick = () => {
          S.network.ssid = ($("#ssidQuick").value || "").trim();
          save(); renderHome(); sheetClose();
          toast(S.network.ssid ? "الاسم اتحفظ" : "الاسم اتفضّى");
        };
        const c = $("#ssidClear");
        if (c) c.onclick = () => { S.network.ssid = ""; save(); renderHome(); sheetClose(); };
      }
    );
  }

  function sheetRename() {
    sheetOpen(
      "تغيير اسم الشبكة",
      '<div class="note-box warn">تغيير اسم الشبكة بيتعمل من صفحة الراوتر، مش من التطبيق. التطبيق بيوريك الخطوات ويفتحلك الصفحة.</div>' +
        noRouterNote() + routerLinkBtn() +
        '<ol class="steps">' + STEPS_NAME.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol>" +
        '<div class="field"><label>الاسم الجديد اللي عايزه</label><input id="newSsid" placeholder="مثال: Ahmed-Home"><div class="sub">هنحفظه في التطبيق كمرجع ليك.</div></div>' +
        '<button class="btn soft block" type="button" id="newSsidSave">احفظه في التطبيق</button>',
      () => {
        $("#newSsidSave").onclick = () => {
          const v = ($("#newSsid").value || "").trim();
          if (!v) return toast("اكتب الاسم");
          S.network.ssid = v; save(); renderHome(); sheetClose(); toast("الاسم اتحفظ");
        };
      }
    );
  }

  function sheetPassword() {
    sheetOpen(
      "تغيير باسورد الواي فاي",
      '<div class="note-box warn">الباسورد بيتغيّر من صفحة الراوتر بس. التطبيق مش بيقرا باسوردك ولا بيحفظه.</div>' +
        noRouterNote() + routerLinkBtn() +
        '<ol class="steps">' + STEPS_PASS.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol>" +
        '<div class="note-box">لو نسيت باسورد الراوتر نفسه: اضغط زرار Reset في الراوتر 10 ثواني، وبعدها الدخول بيبقى ببيانات المصنع المكتوبة على الملصق تحته.</div>'
    );
  }

  function sheetReboot() {
    sheetOpen(
      "إعادة تشغيل الراوتر",
      '<div class="note-box warn">إعادة التشغيل بتتعمل من صفحة الراوتر. المتصفح مش بيقدر يبعت أمر للراوتر.</div>' +
        noRouterNote() + routerLinkBtn() +
        '<ol class="steps"><li>افتح صفحة الراوتر.</li><li>روح لـ System Tools ← Reboot (أو Administration ← Reboot).</li><li>اضغط Reboot واستنى دقيقتين.</li></ol>'
    );
  }

  function sheetSignal() {
    const c = navigator.connection || {};
    sheetOpen(
      "قوة الإشارة",
      '<div class="note-box">المتصفح مش بيقرا قوة إشارة الواي فاي. اللي بنعرفه هو تقدير المتصفح لسرعة الاتصال:</div>' +
        '<div class="sheet-item"><div class="t"><b>نوع الاتصال</b><span>' + esc(c.type || (navigator.onLine ? "متصل" : "غير متصل")) + "</span></div></div>" +
        '<div class="sheet-item"><div class="t"><b>السرعة التقديرية</b><span>' + esc(c.effectiveType ? c.effectiveType.toUpperCase() : "غير متاح") + "</span></div></div>" +
        '<div class="sheet-item"><div class="t"><b>زمن الاستجابة التقديري</b><span>' + esc(c.rtt ? c.rtt + " ms" : "غير متاح") + "</span></div></div>" +
        '<p class="hint">لقياس حقيقي استخدم «اختبار السرعة». قوة الإشارة نفسها بتظهر في إعدادات الواي فاي في الموبايل أو صفحة الراوتر.</p>'
    );
  }

  /* ---- schedule ---- */
  function sheetSchedule() {
    const rows = S.schedules.length
      ? S.schedules
          .map(
            (s) =>
              '<div class="sheet-item"><div class="t"><b>' + esc(s.label) + '</b><span class="ar">' + esc(s.time) + " · " + (s.days.length ? s.days.map((d) => "أحد اثنين تلات أربع خميس جمعة سبت".split(" ")[d]).join(" ") : "كل يوم") + "</span></div>" +
              '<button class="toggle" type="button" role="switch" aria-checked="' + (s.enabled ? "true" : "false") + '" data-toggleSched="' + s.id + '"><i></i></button>' +
              '<button class="x-btn" type="button" data-delsched="' + s.id + '">' + ICONS.trash + "</button></div>"
          )
          .join("")
      : '<div class="empty"><b>مفيش مواعيد</b>ضيف موعد لتنبيه قطع أو إعادة تشغيل.</div>';
    sheetOpen(
      "الجدولة",
      rows +
        '<div class="field" style="margin-top:14px"><label>الاسم</label><input id="schLabel" placeholder="مثال: قطع الليل"></div>' +
        '<div class="field"><label>الوقت</label><input id="schTime" type="time" value="23:00"></div>' +
        '<div class="field"><label>الأيام</label><div class="days" id="schDays">' +
        "أحد اثنين تلات أربع خميس جمعة سبت".split(" ").map((d, i) => '<button type="button" data-day="' + i + '">' + d + "</button>").join("") +
        "</div></div>" +
        '<button class="btn primary block" type="button" id="schAdd">' + ICONS.plus + "أضف الموعد</button>" +
        '<div class="note-box warn">التنبيه ده محلي في التطبيق: بيوصلك والتطبيق مفتوح أو في الخلفية. أندرويد ممكن يوقف التنبيه لو قفلت التطبيق من قائمة التطبيقات. الراوتر نفسه بيتظبط من صفحته.</div>' +
        routerLinkBtn(),
      () => {
        const picked = {};
        $$("#schDays button").forEach((b) => (b.onclick = () => {
          const d = b.dataset.day;
          picked[d] = !picked[d];
          b.classList.toggle("on", !!picked[d]);
        }));
        $("#schAdd").onclick = () => {
          const label = ($("#schLabel").value || "").trim();
          const time = $("#schTime").value || "23:00";
          if (!label) return toast("اكتب اسم الموعد");
          S.schedules.push({ id: uid(), label: label, time: time, days: Object.keys(picked).filter((k) => picked[k]).map(Number), enabled: true });
          save(); renderSettings(); sheetSchedule(); toast("الموعد اتضاف");
        };
        $$("[data-delsched]").forEach((b) => (b.onclick = () => {
          S.schedules = S.schedules.filter((s) => s.id !== b.dataset.delsched);
          save(); renderSettings(); sheetSchedule();
        }));
        $$("[data-toggleSched]").forEach((b) => (b.onclick = () => {
          const s = S.schedules.find((x) => x.id === b.dataset.toggleSched);
          if (s) { s.enabled = !s.enabled; save(); sheetSchedule(); }
        }));
      }
    );
  }

  /* ---- backup ---- */
  function sheetBackup() {
    sheetOpen(
      "نسخة احتياطية",
      '<div class="note-box">النسخة فيها إعدادات التطبيق: الأجهزة، الراوترات، القياسات، والمواعيد. مفيش أي باسورد جواها.</div>' +
        '<button class="btn primary block" type="button" id="expBtn">' + ICONS.download + "تنزيل ملف نسخة</button>" +
        '<button class="btn soft block" type="button" id="copyBtn">' + ICONS.copy + "نسخ البيانات كنص</button>" +
        '<label class="btn outline block" for="impFile">' + ICONS.upload + "استرجاع من ملف</label>" +
        '<input id="impFile" type="file" accept="application/json,.json" class="hidden">',
      () => {
        $("#expBtn").onclick = () => {
          const blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "router-manager-" + new Date().toISOString().slice(0, 10) + ".json";
          document.body.appendChild(a); a.click(); a.remove();
          toast("الملف اتنزل");
        };
        $("#copyBtn").onclick = async () => {
          try { await navigator.clipboard.writeText(JSON.stringify(S)); toast("اتنسخ"); }
          catch (e) { toast("النسخ مش مسموح"); }
        };
        $("#impFile").onchange = (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          const rd = new FileReader();
          rd.onload = () => {
            try {
              const o = JSON.parse(String(rd.result));
              if (!o || typeof o !== "object") throw new Error("bad");
              S = Object.assign(JSON.parse(JSON.stringify(EMPTY)), o);
              save(); sheetClose();
              show("home"); toast("البيانات اترجعت");
            } catch (err) { toast("الملف مش صحيح"); }
          };
          rd.readAsText(f);
        };
      }
    );
  }

  /* ---- about ---- */
  function sheetAbout() {
    const rows = [
      ["قياس السرعة", "شغال", "قياس حقيقي على سيرفرات Cloudflare: تنزيل ورفع وبينغ."],
      ["عنوان IP ومعلومات الاتصال", "شغال", "بيتقرا من المتصفح ومن سيرفر القياس."],
      ["تعرّف على عنوان الراوتر", "شغال جزئيًا", "بنجرّب بوابة الشبكة والعناوين المعتادة. بعض المتصفحات بتمنع الفحص من صفحة آمنة."],
      ["قائمة أجهزة الشبكة", "يدوي", "المتصفح مش بيقدر يقرا أجهزة الراوتر. انت اللي بتضيفها."],
      ["حظر جهاز فعليًا", "محتاج الراوتر", "التطبيق بيسجل الحظر، والتنفيذ من صفحة الراوتر."],
      ["تغيير اسم الشبكة والباسورد", "محتاج الراوتر", "التطبيق بيوريك الخطوات ويفتح الصفحة."],
      ["فحص تشفير الواي فاي", "محتاج الراوتر", "WPA2/WPA3 وكلمة المرور مش بيتقروا من المتصفح."],
      ["الجدولة والتنبيهات", "شغال محليًا", "تنبيهات على الموبايل والتطبيق مفتوح. مش أوامر للراوتر."],
      ["استهلاك الموبايل واسم الشبكة", "جوه التطبيق", "تطبيق أندرويد بيقرا عدّاد البيانات واسم الواي فاي. المتصفح ممنوع من الاتنين."],
      ["نسخة احتياطية", "شغال", "تصدير واستيراد إعدادات التطبيق."],
    ];
    sheetOpen(
      "إيه اللي شغال فعلاً؟",
      '<div class="note-box">التطبيق ده بيقول الحقيقة: بيشتغل اللي المتصفح يقدر يعمله، وبيقول بصراحة على اللي محتاج دخول على الراوتر بدل ما يدّعي إنه عمله.</div>' +
        rows
          .map(
            (r) =>
              '<div class="sheet-item"><div class="t"><b>' + esc(r[0]) + '</b><span class="ar">' + esc(r[2]) + "</span></div>" +
              '<span class="chip ' + (r[1] === "شغال" ? "" : r[1] === "محتاج الراوتر" ? "muted" : "warn") + '">' + esc(r[1]) + "</span></div>"
          )
          .join("") +
        '<p class="hint" style="margin-top:12px">الإصدار ' + APP_VERSION + " · بياناتك كلها على جهازك في تخزين المتصفح.</p>"
    );
  }

  function sheetProfile() {
    sheetOpen(
      "اسمك في التطبيق",
      '<div class="field"><label>الاسم</label><input id="profIn" value="' + esc(S.profile.name) + '" placeholder="اكتب اسمك"></div>' +
        '<button class="btn primary block" type="button" id="profSave">حفظ</button>' +
        '<p class="hint">الاسم بيظهر في التطبيق بس ومش بيتبعت لأي حاجة.</p>',
      () => {
        $("#profSave").onclick = () => {
          S.profile.name = ($("#profIn").value || "").trim();
          save(); renderAccount(); sheetClose();
        };
      }
    );
  }

  function sheetNotify() {
    const perm = "Notification" in window ? Notification.permission : "unsupported";
    sheetOpen(
      "التنبيهات",
      '<div class="sheet-item"><div class="t"><b>حالة الإذن</b><span class="ar">' + (perm === "granted" ? "مسموح" : perm === "denied" ? "مرفوض من المتصفح" : perm === "unsupported" ? "المتصفح مش بيدعمه" : "لسه مش مسموح") + "</span></div></div>" +
        (perm === "default" ? '<button class="btn primary block" type="button" id="permBtn">اسمح بالتنبيهات</button>' : "") +
        (perm === "granted" ? '<button class="btn soft block" type="button" id="testBtn">ابعت تنبيه تجربة</button>' : "") +
        '<div class="note-box">التنبيهات بتوصل والتطبيق مفتوح أو في الخلفية. لو رفضتها من المتصفح، فعّلها من إعدادات الموقع في كروم.</div>',
      () => {
        const b = $("#permBtn");
        if (b) b.onclick = async () => {
          const p = await Notification.requestPermission();
          S.settings.notify = p === "granted"; save(); renderSettings(); sheetNotify();
        };
        const t = $("#testBtn");
        if (t) t.onclick = () => new Notification("راوتر", { body: "التنبيهات شغالة", icon: "icon-192.png" });
      }
    );
  }

  function sheetWipe() {
    sheetOpen(
      "مسح بيانات التطبيق",
      '<div class="note-box warn">هيتشال كل حاجة: الأجهزة، الراوترات، القياسات، المواعيد، والاسم. مفيش رجوع بعد التأكيد.</div>' +
        '<button class="btn primary block" type="button" id="wipeBtn" style="background:var(--danger);background-image:none">امسح كل البيانات</button>',
      () => {
        $("#wipeBtn").onclick = () => {
          S = JSON.parse(JSON.stringify(EMPTY));
          save(); sheetClose(); applyTheme(); show("home"); toast("كل البيانات اتمسحت");
        };
      }
    );
  }

  /* ---- device sheet ---- */
  function deviceSheet(id) {
    const d = id ? S.devices.find((x) => x.id === id) : null;
    sheetOpen(
      d ? "تعديل الجهاز" : "إضافة جهاز",
      '<div class="field"><label>اسم الجهاز</label><input id="dName" placeholder="مثال: موبايلي" value="' + esc(d ? d.name : "") + '"></div>' +
        '<div class="field"><label>النوع</label><div class="seg" id="dType">' +
        Object.keys(DEV_TYPES).map((k) => '<button type="button" data-type="' + k + '" class="' + (d && d.type === k ? "on" : "") + '">' + DEV_TYPES[k] + "</button>").join("") +
        "</div></div>" +
        '<div class="field"><label>عنوان IP (اختياري)</label><input id="dIp" dir="ltr" inputmode="decimal" placeholder="192.168.1.12" value="' + esc(d ? d.ip || "" : "") + '"></div>' +
        '<button class="btn primary block" type="button" id="dSave">حفظ</button>' +
        (d ? '<button class="btn outline block" type="button" id="dDel" style="color:var(--danger)">حذف الجهاز</button>' : "") +
        '<p class="hint">العنوان اللي تكتبه انت. التطبيق مش بيقدر يقراه من الشبكة.</p>',
      () => {
        let type = d ? d.type : "phone";
        $$("#dType button").forEach((b) => (b.onclick = () => {
          type = b.dataset.type;
          $$("#dType button").forEach((x) => x.classList.toggle("on", x === b));
        }));
        $("#dSave").onclick = () => {
          const name = ($("#dName").value || "").trim();
          const ip = ($("#dIp").value || "").trim();
          if (!name) return toast("اكتب اسم الجهاز");
          if (ip && !/^(\d{1,3}\.){3}\d{1,3}$/.test(ip)) return toast("عنوان IP مش صحيح");
          if (d) { d.name = name; d.type = type; d.ip = ip; }
          else S.devices.push({ id: uid(), name: name, type: type, ip: ip, blocked: false, addedAt: Date.now() });
          save(); renderDevices(); renderHome(); sheetClose(); toast("اتحفظ");
        };
        const del = $("#dDel");
        if (del) del.onclick = () => {
          S.devices = S.devices.filter((x) => x.id !== d.id);
          save(); renderDevices(); renderHome(); sheetClose(); toast("اتشال");
        };
      }
    );
  }

  /* ================= NOTIFICATIONS + SCHEDULES ================= */
  let lastDayFired = {};
  setInterval(() => {
    if (!S.settings.notify || !("Notification" in window) || Notification.permission !== "granted") return;
    const now = new Date();
    const hm = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    const day = now.getDay();
    const key = now.toDateString();
    S.schedules.forEach((s) => {
      if (!s.enabled || s.time !== hm) return;
      if (s.days.length && s.days.indexOf(day) < 0) return;
      const fired = lastDayFired[s.id];
      if (fired === key) return;
      lastDayFired[s.id] = key;
      try { new Notification("راوتر · " + s.label, { body: "الموعد ده بيبدأ دلوقتي", icon: "icon-192.png" }); } catch (e) {}
    });
  }, 30000);

  /* ================= BOOT 2 ================= */
  let installEvt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installEvt = e;
  });

  window.__RM.boot2 = function () {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
    setTimeout(() => {
      runSecurityChecks().then(() => { if (current === "security" || current === "speed") { renderSecurity(); renderSpeed(); } });
    }, 1200);
    renderSettings();
    renderAccount();
    const ib2 = $("#installBtn");
    if (ib2) ib2.onclick = async () => {
      if (!installEvt) return toast("افتح الصفحة من كروم وثبّتها من القائمة");
      installEvt.prompt();
      try { await installEvt.userChoice; } catch (e) {}
      installEvt = null;
      renderAccount();
    };
    $("#startTestBtn").onclick = runSpeedTest;
    $("#rescanBtn").onclick = async () => {
      $("#secHeroSub").textContent = "بيفحص…";
      await runSecurityChecks();
      renderSecurity();
      if (current === "speed") renderSpeed();
      toast("الفحص خلص");
    };
  };


  /* ================= CONSUMPTION ================= */
  function fmtBytes(b) {
    b = b || 0;
    if (b < 1024) return b + " B";
    if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
    if (b < 1073741824) return (b / 1048576).toFixed(1) + " MB";
    return (b / 1073741824).toFixed(2) + " GB";
  }

  function sessionUsage() {
    let bytes = (S.session && S.session.bytes) || 0;
    let reqs = (S.session && S.session.reqs) || 0;
    try {
      const nav = performance.getEntriesByType("navigation")[0];
      if (nav) { bytes += nav.transferSize || 0; reqs++; }
      performance.getEntriesByType("resource").forEach(function (e) {
        bytes += e.transferSize || 0;
        reqs++;
      });
    } catch (e) {}
    return { bytes: bytes, reqs: reqs };
  }

  // What the Android shell can read and a browser cannot: the real SSID and the
  // phone's own data counters. The shell exposes window.RouterNative.getInfo()
  // and mirrors it into localStorage["router-native:v1"]. Both are absent in a
  // plain browser, so this returns null there and nothing is invented.
  function nativeInfo() {
    try {
      if (window.RouterNative && typeof window.RouterNative.getInfo === "function") {
        const j = JSON.parse(window.RouterNative.getInfo());
        if (j && typeof j === "object") { j.at = Date.now(); return j; }
      }
    } catch (e) {}
    try {
      const raw = localStorage.getItem("router-native:v1");
      if (raw) {
        const j = JSON.parse(raw);
        if (j && typeof j === "object") return j;
      }
    } catch (e) {}
    return null;
  }

  function nativeRecord() {
    const n = nativeInfo();
    if (!n) return null;
    const u = n.usage && typeof n.usage === "object" ? n.usage : null;
    const bytes = u && typeof u.monthlyTotalBytes === "number" && isFinite(u.monthlyTotalBytes) ? u.monthlyTotalBytes : null;
    const ssid = typeof n.ssid === "string" ? n.ssid.trim() : "";
    if (bytes === null && !ssid) return null;
    return {
      rec: { usedGB: bytes === null ? null : bytes / 1e9, ssid: ssid, period: (u && u.periodLabel) || "", source: "device" },
      at: n.at || Date.now(),
    };
  }

  function phoneRecord() {
    const found = [];
    const r = S.phone && S.phone.record;
    if (r && typeof r === "object") {
      const hasNum = typeof r.usedGB === "number" && isFinite(r.usedGB);
      const hasSsid = typeof r.ssid === "string" && r.ssid.trim().length > 0;
      if (hasNum || hasSsid) {
        const t = r.at ? new Date(r.at).getTime() : 0;
        found.push({ rec: r, at: t && isFinite(t) ? t : (S.phone.at || Date.now()), hasNum: hasNum, hasSsid: hasSsid });
      }
    }
    const nr = nativeRecord();
    if (nr) found.push({ rec: nr.rec, at: nr.at, hasNum: nr.rec.usedGB !== null, hasSsid: !!nr.rec.ssid });
    if (!found.length) return null;
    // A real number beats a name-only reading; otherwise the newest reading wins.
    const withNum = found.filter((x) => x.hasNum).sort((a, b) => b.at - a.at)[0];
    const pick = withNum || found.sort((a, b) => b.at - a.at)[0];
    pick.fresh = Date.now() - pick.at < 7 * 86400000;
    return pick;
  }

  async function fetchPhone(force) {
    const id = ((S.phone && S.phone.gistId) || "").trim();
    if (!id) return;
    if (!force && S.phone.at && Date.now() - S.phone.at < 60000) return;
    try {
      const r = await fetch("https://api.github.com/gists/" + encodeURIComponent(id), {
        cache: "no-store",
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json();
      const files = j.files || {};
      const f = files["state.json"] || files[Object.keys(files)[0]];
      if (!f) throw new Error("مفيش ملف state.json");
      let content = f.content || "";
      if (f.truncated && f.raw_url) content = await (await fetch(f.raw_url, { cache: "no-store" })).text();
      const rec = JSON.parse(content);
      S.phone.record = rec;
      S.phone.at = Date.now();
      S.phone.error = "";
      save();
    } catch (e) {
      S.phone.error = String((e && e.message) || e);
    }
  }

  function planInfo() {
    const p = S.plan || {};
    const quota = +p.quotaGB || 0;
    const ph = phoneRecord();
    const fromPhone = !!(ph && ph.fresh && ph.hasNum);
    const used = fromPhone ? +ph.rec.usedGB || 0 : +p.usedGB || 0;
    const day = Math.min(28, Math.max(1, +p.cycleDay || 1));
    const now = new Date();
    let start = new Date(now.getFullYear(), now.getMonth(), day);
    if (start > now) start = new Date(now.getFullYear(), now.getMonth() - 1, day);
    const end = new Date(start.getFullYear(), start.getMonth() + 1, day);
    const daysTotal = Math.max(1, Math.round((end - start) / 86400000));
    const daysLeft = Math.max(0, Math.round((end - now) / 86400000));
    const remain = quota ? Math.max(0, quota - used) : 0;
    return {
      quota: quota, used: used, remain: remain,
      daysTotal: daysTotal, daysLeft: daysLeft,
      perDay: daysLeft ? remain / daysLeft : remain,
      pct: quota ? Math.min(100, (used / quota) * 100) : 0,
      source: fromPhone ? "phone" : used ? "manual" : "none",
      start: start, end: end,
    };
  }

  function renderConsumption() {
    const body = $("#consBody");
    if (!body) return;
    const u = sessionUsage();
    const p = planInfo();
    const ph = phoneRecord();

    let h = "";

    h += '<div class="card">' +
      '<div class="sec-head"><div class="sec-ico">' + ICONS.data + '</div><div class="sec-txt"><b>استهلاك التطبيق في الجلسة</b>' +
      '<span class="chip muted">التطبيق ده بس</span></div><button class="text-btn" type="button" id="resetSession">تصفير</button></div>' +
      '<div class="big-num"><span dir="ltr">' + fmtBytes(u.bytes) + '</span> <small>' + u.reqs + ' طلب</small></div>' +
      '<p class="hint">ده اللي التطبيق نفسه نقله من الشبكة من وقت ما فتحته. مش استهلاك الموبايل كله — المتصفح مش بيقدر يقرا ده.</p>' +
      '</div>';

    if (ph && ph.fresh) {
      h += '<div class="card">' +
        '<div class="sec-head"><div class="sec-ico">' + ICONS.phone + '</div><div class="sec-txt"><b>استهلاك الشهر من الموبايل</b>' +
        '<span class="tag">من الموبايل</span></div></div>' +
        (ph.hasNum
          ? '<div class="big-num"><span dir="ltr">' + num(ph.rec.usedGB, 2) + '</span> <small>GB</small></div>'
          : '<p class="hint">وصل من الموبايل اسم الشبكة بس، ورقم الاستهلاك لسه ماوصلش. اكتبه في «الباقة» لحد ما يوصل.</p>') +
        '<div class="kv"><span>آخر تحديث</span><b>' + fmtDate(ph.at) + '</b></div>' +
        (ph.rec.ssid ? '<div class="kv"><span>الشبكة وقت الإرسال</span><b class="ar">' + esc(ph.rec.ssid) + '</b></div>' : '') +
        '<p class="hint">الرقم ده مقروء من عدّاد موبايلك. لو التطبيق ما اتفتحش من فترة، ده آخر رقم وصله.</p></div>';
    } else if (nativeInfo()) {
      // Inside the Android app there is nothing to set up: it reads the counters itself.
      h += '<div class="card">' +
        '<div class="sec-head"><div class="sec-ico">' + ICONS.phone + '</div><div class="sec-txt"><b>استهلاك الشهر</b>' +
        '<span class="chip warn">مستني الرقم من الموبايل</span></div></div>' +
        '<p class="hint">التطبيق بيقرا عدّاد البيانات من موبايلك بنفسه. الرقم لسه مش ظاهر — غالبًا صلاحية «الوصول لاستخدام البيانات» مقفولة للتطبيق.</p>' +
        '<button class="btn soft block" type="button" id="usagePerm">افتح إعدادات الصلاحية</button></div>';
    } else {
      h += '<div class="card">' +
        '<div class="sec-head"><div class="sec-ico">' + ICONS.phone + '</div><div class="sec-txt"><b>استهلاك الشهر</b>' +
        '<span class="chip muted">من التطبيق على أندرويد</span></div></div>' +
        '<p class="hint">المتصفح مش بيقدر يقرا عدّاد بيانات الموبايل. الرقم الحقيقي بيظهر جوه تطبيق «راوتر» على أندرويد. هنا اكتب رقمك بإيدك في «الباقة» تحت، أو شوفه من: أندرويد ← الإعدادات ← الشبكة ← استهلاك البيانات.</p></div>';
    }

    h += '<div class="card">' +
      '<div class="sec-head"><div class="sec-ico">' + ICONS.clock + '</div><div class="sec-txt"><b>الباقة</b>' +
      '<span class="chip ' + (p.source === "phone" ? "" : "muted") + '">' + (p.source === "phone" ? "من الموبايل" : p.source === "manual" ? "مكتوبة بإيدك" : "لسه فاضية") + '</span></div>' +
      '<button class="text-btn" type="button" data-sheet="plan">تعديل</button></div>';

    if (p.quota) {
      h += '<div class="big-num"><span dir="ltr">' + num(p.used, 2) + '</span> <small>من ' + num(p.quota, 0) + ' GB</small></div>' +
        '<div class="bar"><i style="width:' + p.pct.toFixed(1) + '%"></i></div>' +
        '<div class="kv"><span>الباقي</span><b>' + num(p.remain, 2) + ' GB</b></div>' +
        '<div class="kv"><span>أيام باقية في الشهر</span><b>' + p.daysLeft + ' من ' + p.daysTotal + '</b></div>' +
        '<div class="kv"><span>الميزانية اليومية</span><b>' + num(p.perDay, 2) + ' GB/يوم</b></div>' +
        '<p class="hint">الحساب على بداية الشهر اللي كتبتها (' + p.start.getDate() + '/' + (p.start.getMonth() + 1) + '). ' +
          (p.source === "phone" ? "المستهلك متقاس من عدّاد موبايلك." : "المستهلك اللي كتبته انت — مش مقاس.") + '</p>';
    } else {
      h += '<p class="hint">اكتب سعر الباقة بالجيجا وبداية الشهر، وهنحسبلك الباقي والميزانية اليومية.</p>' +
        '<button class="btn soft block" type="button" data-sheet="plan">اكتب بيانات الباقة</button>';
    }
    h += '</div>';

    h += '<div class="card"><b style="font-size:.9rem">الاستهلاك الحقيقي لكل جهاز</b>' +
      '<p class="hint">التوزيع الحقيقي على الأجهزة موجود عند الراوتر نفسه، مش في المتصفح.</p>' +
      routerLinkBtn() +
      (S.routers[0] ? "" : '<p class="hint">لسه مفيش راوتر محفوظ — اضغط «تعرّف على الراوتر» في الإعدادات.</p>') +
      '</div>';

    body.innerHTML = h;
    paintIcons(body);
    const rs = $("#resetSession");
    if (rs) rs.onclick = function () { S.session = { bytes: 0, reqs: 0 }; save(); renderConsumption(); toast("اتصفّر للجلسة دي"); };
    const up = $("#usagePerm");
    if (up) up.onclick = function () {
      try {
        if (window.RouterNative && typeof window.RouterNative.openUsageAccessSettings === "function") {
          window.RouterNative.openUsageAccessSettings();
          return;
        }
      } catch (e) {}
      toast("إعدادات أندرويد ← التطبيقات ← راوتر ← صلاحية الوصول لاستخدام البيانات");
    };
  }

  function sheetPlan() {
    const p = S.plan || {};
    const ph = phoneRecord();
    sheetOpen(
      "بيانات الباقة",
      '<div class="note-box">الباقة انت اللي بتكتبها. الاستهلاك نفسه بيتقاس من الموبايل جوه التطبيق على أندرويد.</div>' +
        '<div class="field"><label>الباقة الشهرية (جيجا)</label><input id="pQuota" inputmode="decimal" placeholder="مثال: 200" value="' + esc(p.quotaGB || "") + '"></div>' +
        '<div class="field"><label>بداية الشهر (يوم)</label><input id="pDay" inputmode="numeric" placeholder="1" value="' + esc(p.cycleDay || 1) + '"><div class="sub">مثال: لو الباقة بتتجدد يوم 5، اكتب 5</div></div>' +
        '<div class="field"><label>المستهلك لحد دلوقتي (جيجا)</label><input id="pUsed" inputmode="decimal" placeholder="مثال: 42.5" value="' + esc(p.usedGB || "") + '">' +
        '<div class="sub">' + (ph && ph.fresh ? "في رقم جاي من الموبايل، وهو اللي بيتحسب. الرقم ده احتياطي." : "اكتبه من إعدادات الموبايل أو من صفحة الراوتر.") + '</div></div>' +
        '<button class="btn primary block" type="button" id="pSave">حفظ</button>',
      () => {
        $("#pSave").onclick = () => {
          S.plan = {
            quotaGB: Math.max(0, parseFloat($("#pQuota").value) || 0),
            cycleDay: Math.min(28, Math.max(1, parseInt($("#pDay").value, 10) || 1)),
            usedGB: Math.max(0, parseFloat($("#pUsed").value) || 0),
            usedAt: Date.now(),
          };
          save(); renderConsumption(); renderHome(); sheetClose(); toast("اتحفظ");
        };
      }
    );
  }

  function sheetPhone() {
    const ph = S.phone || {};
    const rec = ph.record;
    sheetOpen(
      "طريقة قديمة (ملف Gist)",
      '<div class="note-box">الطريقة دي مش محتاجة. تطبيق «راوتر» على أندرويد بيقرا اسم الشبكة وعدّاد البيانات بنفسه. سيبها فاضية إلا لو انت عايز تربط من غير التطبيق (المكروب).</div>' +
        '<div class="field"><label>معرّف الملف (Gist ID)</label><input id="gId" dir="ltr" placeholder="مثال: 8f3c1b..." value="' + esc(ph.gistId || "") + '"><div class="sub">تلاقيه في آخر لينك الملف بعد gist.github.com/اسمك/</div></div>' +
        '<button class="btn primary block" type="button" id="gSave">حفظ واختبار</button>' +
        (ph.error ? '<p class="hint" style="color:var(--danger)">آخر محاولة: ' + esc(ph.error) + "</p>" : "") +
        (rec && typeof rec.usedGB === "number" ? '<div class="kv"><span>آخر وصول</span><b>' + fmtDate(ph.at) + '</b></div><div class="kv"><span>الرقم</span><b>' + num(rec.usedGB, 2) + ' GB</b></div>' : "") +
        '<div class="section-head"><h2>خطوات المكروب (MacroDroid)</h2></div>' +
        '<ol class="steps">' +
        '<li>من GitHub: Settings ← Developer settings ← Personal access tokens ← Fine-grained tokens ← Generate new token. اختار Gists: Read and write. انسخ التوكن.</li>' +
        '<li>اعمل Gist سري فيه ملف اسمه <b dir="ltr">state.json</b> وجواه: <code dir="ltr" style="font-size:.7rem">' + esc('{"ssid":"x","usedGB":0,"at":"2026-01-01T00:00:00Z"}') + "</code></li>" +
        '<li>في MacroDroid: Add Macro ← Trigger: WiFi Connected (أو كل 3 ساعات).</li>' +
        '<li>Action: HTTP Request. Method: PATCH. URL: <code dir="ltr" style="font-size:.68rem">https://api.github.com/gists/معرّف-الملف</code></li>' +
        '<li>Headers: <b dir="ltr">Authorization: Bearer التوكن</b> و <b dir="ltr">Accept: application/vnd.github+json</b></li>' +
        '<li>Body: ' + esc('{"files":{"state.json":{"content":"{\\"ssid\\":\\"{wifi_ssid}\\",\\"usedGB\\":0,\\"at\\":\\"{date}\\"}"}}}') + '</li>' +
        '<li>استبدل <b dir="ltr">{wifi_ssid}</b> بمتغير الشبكة في MacroDroid، و<b dir="ltr">usedGB</b> برقم الاستهلاك اللي المكروب يقراه.</li>' +
        '</ol>' +
        '<div class="note-box warn">اسم الشبكة MacroDroid بيبعته لوحده. رقم الاستهلاك ممكن MacroDroid ما يقدرش يقراه على أندرويد الحديث؛ لو كده سيبه 0 واكتبه انت في «الباقة».</div>' +
        '<button class="btn soft block" type="button" id="gCopy">نسخ قالب JSON</button>',
      () => {
        $("#gSave").onclick = async () => {
          let v = ($("#gId").value || "").trim();
          const m = v.match(/gist\.github\.com\/[^/]+\/([a-f0-9]+)/i);
          if (m) v = m[1];
          S.phone.gistId = v.replace(/[^a-zA-Z0-9]/g, "");
          S.phone.at = 0;
          save();
          if (!S.phone.gistId) { toast("اكتب المعرّف"); return; }
          await fetchPhone(true);
          renderConsumption(); renderHome(); sheetPhone();
          toast(S.phone.record ? "وصلت البيانات" : "لسه مفيش بيانات من الموبايل");
        };
        const cp = $("#gCopy");
        if (cp) cp.onclick = async () => {
          const t = '{"ssid":"اسم الشبكة","usedGB":0,"cycleDay":1,"at":"' + new Date().toISOString() + '"}';
          try { await navigator.clipboard.writeText(t); toast("اتنسخ"); } catch (e) { toast("النسخ مش مسموح"); }
        };
      }
    );
  }

  /* ---------- boot ---------- */
  function boot() {
    applyTheme();
    paintIcons();
    $("#copyIpBtn").innerHTML = ICONS.copy;
    $("#bellBtn").innerHTML = ICONS.bell;
    $("#backBtn").innerHTML = ICONS.back;
    $("#logoBtn").innerHTML = ICONS.router;
    $("#sheetClose").innerHTML = ICONS.x;
    $("#avatarBtn").innerHTML = S.profile.name ? esc(S.profile.name.trim().slice(0, 1)) : ICONS.account;
    $("#avatarBtn").style.fontSize = S.profile.name ? "" : "0";
    const start = (location.hash || "#home").slice(1);
    show(TITLES[start] ? start : "home", { replace: true });
    fetchNetInfo().then(() => { if (current === "home") renderHome(); });
    if (window.__RM.boot2) window.__RM.boot2();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
