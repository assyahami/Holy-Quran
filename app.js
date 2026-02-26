const API_ROOT = "https://api.alquran.cloud/v1/surah";
const PAGE_API_ROOT = "https://api.alquran.cloud/v1/page";
const AYAHS_PER_PAGE = 7;
const BOOKMARKS_KEY = "qread_bookmarks_v1";
const READ_KEY = "qread_read_pages_v1";
const MAX_MUSHAF_PAGE = 604;
const MOBILE_BREAKPOINT = 980;
const MUSHAF_SCAN_KEY = "qread_mushaf_scan_pattern_v1";
const MUSHAF_SCAN_PATTERNS = [
  { id: "everyayah", build: (_pageNumber, pagePad) => `https://everyayah.com/data/images_png/${pagePad}.png` },
  { id: "ksu", build: (_pageNumber, pagePad) => `https://quran.ksu.edu.sa/png_big/${pagePad}.png` },
  { id: "qurancdn", build: (pageNumber) => `https://static.qurancdn.com/images/pages/page_${pageNumber}.png` }
];

const SURAHS = [
  [1, "Al-Fatihah"], [2, "Al-Baqarah"], [3, "Ali 'Imran"], [4, "An-Nisa"], [5, "Al-Ma'idah"],
  [6, "Al-An'am"], [7, "Al-A'raf"], [8, "Al-Anfal"], [9, "At-Tawbah"], [10, "Yunus"],
  [11, "Hud"], [12, "Yusuf"], [13, "Ar-Ra'd"], [14, "Ibrahim"], [15, "Al-Hijr"],
  [16, "An-Nahl"], [17, "Al-Isra"], [18, "Al-Kahf"], [19, "Maryam"], [20, "Ta-Ha"],
  [21, "Al-Anbiya"], [22, "Al-Hajj"], [23, "Al-Mu'minun"], [24, "An-Nur"], [25, "Al-Furqan"],
  [26, "Ash-Shu'ara"], [27, "An-Naml"], [28, "Al-Qasas"], [29, "Al-'Ankabut"], [30, "Ar-Rum"],
  [31, "Luqman"], [32, "As-Sajdah"], [33, "Al-Ahzab"], [34, "Saba"], [35, "Fatir"],
  [36, "Ya-Sin"], [37, "As-Saffat"], [38, "Sad"], [39, "Az-Zumar"], [40, "Ghafir"],
  [41, "Fussilat"], [42, "Ash-Shuraa"], [43, "Az-Zukhruf"], [44, "Ad-Dukhan"], [45, "Al-Jathiyah"],
  [46, "Al-Ahqaf"], [47, "Muhammad"], [48, "Al-Fath"], [49, "Al-Hujurat"], [50, "Qaf"],
  [51, "Adh-Dhariyat"], [52, "At-Tur"], [53, "An-Najm"], [54, "Al-Qamar"], [55, "Ar-Rahman"],
  [56, "Al-Waqi'ah"], [57, "Al-Hadid"], [58, "Al-Mujadila"], [59, "Al-Hashr"], [60, "Al-Mumtahanah"],
  [61, "As-Saf"], [62, "Al-Jumu'ah"], [63, "Al-Munafiqun"], [64, "At-Taghabun"], [65, "At-Talaq"],
  [66, "At-Tahrim"], [67, "Al-Mulk"], [68, "Al-Qalam"], [69, "Al-Haqqah"], [70, "Al-Ma'arij"],
  [71, "Nuh"], [72, "Al-Jinn"], [73, "Al-Muzzammil"], [74, "Al-Muddathir"], [75, "Al-Qiyamah"],
  [76, "Al-Insan"], [77, "Al-Mursalat"], [78, "An-Naba"], [79, "An-Nazi'at"], [80, "'Abasa"],
  [81, "At-Takwir"], [82, "Al-Infitar"], [83, "Al-Mutaffifin"], [84, "Al-Inshiqaq"], [85, "Al-Buruj"],
  [86, "At-Tariq"], [87, "Al-A'la"], [88, "Al-Ghashiyah"], [89, "Al-Fajr"], [90, "Al-Balad"],
  [91, "Ash-Shams"], [92, "Al-Layl"], [93, "Ad-Duha"], [94, "Ash-Sharh"], [95, "At-Tin"],
  [96, "Al-'Alaq"], [97, "Al-Qadr"], [98, "Al-Bayyinah"], [99, "Az-Zalzalah"], [100, "Al-'Adiyat"],
  [101, "Al-Qari'ah"], [102, "At-Takathur"], [103, "Al-'Asr"], [104, "Al-Humazah"], [105, "Al-Fil"],
  [106, "Quraysh"], [107, "Al-Ma'un"], [108, "Al-Kawthar"], [109, "Al-Kafirun"], [110, "An-Nasr"],
  [111, "Al-Masad"], [112, "Al-Ikhlas"], [113, "Al-Falaq"], [114, "An-Nas"]
];

const elements = {
  appRoot: document.querySelector(".app-root"),
  sidebar: document.getElementById("sidebar"),
  sidebarToggle: document.getElementById("sidebarToggle"),
  sidebarClose: document.getElementById("sidebarClose"),
  sidebarOverlay: document.getElementById("sidebarOverlay"),
  mobilePlayToggle: document.getElementById("mobilePlayToggle"),
  toast: document.getElementById("toast"),
  clearBookmarks: document.getElementById("clearBookmarks"),
  tabStudy: document.getElementById("tabStudy"),
  tabMushaf: document.getElementById("tabMushaf"),
  studyView: document.getElementById("studyView"),
  mushafView: document.getElementById("mushafView"),
  surahSelect: document.getElementById("surahSelect"),
  translationSelect: document.getElementById("translationSelect"),
  surahTitle: document.getElementById("surahTitle"),
  readProgress: document.getElementById("readProgress"),
  bookPage: document.getElementById("bookPage"),
  prevPage: document.getElementById("prevPage"),
  nextPage: document.getElementById("nextPage"),
  pageRange: document.getElementById("pageRange"),
  pageIndicator: document.getElementById("pageIndicator"),
  bookmarkPage: document.getElementById("bookmarkPage"),
  bookmarksList: document.getElementById("bookmarksList"),
  audioPlayer: document.getElementById("audioPlayer"),
  playFromStart: document.getElementById("playFromStart"),
  pauseAudio: document.getElementById("pauseAudio"),
  playingStatus: document.getElementById("playingStatus"),
  toggleRead: document.getElementById("toggleRead"),
  mushafPrev: document.getElementById("mushafPrev"),
  mushafNext: document.getElementById("mushafNext"),
  mushafRange: document.getElementById("mushafRange"),
  mushafIndicator: document.getElementById("mushafIndicator"),
  mushafLeft: document.getElementById("mushafLeft"),
  mushafRight: document.getElementById("mushafRight"),
  mushafJump: document.getElementById("mushafJump"),
  mushafJumpBtn: document.getElementById("mushafJumpBtn")
};

const state = {
  activeTab: "study",
  surahNumber: 1,
  surahName: "",
  translation: "en",
  pages: [],
  currentPage: 1,
  ayahAudioQueue: [],
  queueIndex: -1,
  currentPlayingAyah: null,
  mushafPage: 1,
  mushafCache: {},
  mushafScanPattern: localStorage.getItem(MUSHAF_SCAN_KEY) || "",
  mushafScanChecked: false,
  mushafUsingScan: false,
  toastTimer: null,
  isMushafLoading: false,
  lastMushafMobileMode: null
};

function isMobileView() {
  return window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function makeId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `bmk_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function getBookmarks() {
  return readJson(BOOKMARKS_KEY, []);
}

function setBookmarks(items) {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(items.slice(0, 120)));
}

function getReadPages() {
  return readJson(READ_KEY, {});
}

function setReadPages(data) {
  localStorage.setItem(READ_KEY, JSON.stringify(data));
}

function showToast(message) {
  if (!elements.toast) return;
  clearTimeout(state.toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  state.toastTimer = setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2200);
}

function setSidebarOpen(open) {
  const shouldOpen = open && isMobileView();
  document.body.classList.toggle("sidebar-open", shouldOpen);
  if (elements.sidebarOverlay) {
    elements.sidebarOverlay.hidden = !shouldOpen;
  }
}

function applyMushafFocusMode() {
  const focus = state.activeTab === "mushaf";
  document.body.classList.toggle("mushaf-focus", focus);
}

function renderLoading(target, text) {
  target.innerHTML = `<div class="loading-block">${escapeHtml(text)}</div>`;
}

function populateSurahs() {
  elements.surahSelect.innerHTML = SURAHS.map(
    ([n, name]) => `<option value="${n}">${n}. ${escapeHtml(name)}</option>`
  ).join("");
}

function chunkAyahs(ayahs) {
  const pages = [];
  for (let i = 0; i < ayahs.length; i += AYAHS_PER_PAGE) {
    pages.push(ayahs.slice(i, i + AYAHS_PER_PAGE));
  }
  return pages;
}

function toArabicDigits(value) {
  const map = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(value)
    .split("")
    .map((ch) => (/\d/.test(ch) ? map[Number(ch)] : ch))
    .join("");
}

function normalizeOddPage(pageNumber) {
  const clamped = Math.min(MAX_MUSHAF_PAGE, Math.max(1, pageNumber));
  return clamped % 2 === 0 ? clamped - 1 : clamped;
}

function clampMushafPage(pageNumber) {
  return Math.min(MAX_MUSHAF_PAGE, Math.max(1, pageNumber));
}

function playPageFlipSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  if (!state.pageSoundContext) state.pageSoundContext = new AudioCtx();
  const ctx = state.pageSoundContext;
  if (ctx.state === "suspended") ctx.resume().catch(() => {});

  const duration = 0.09;
  const sampleRate = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, sampleRate * duration, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) {
    const progress = i / data.length;
    data[i] = (Math.random() * 2 - 1) * (1 - progress) * 0.17;
  }
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = 1300;
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start();
}

function getReadCountForSurah(surahNumber) {
  const readPages = getReadPages();
  return Object.keys(readPages).filter((key) => key.startsWith(`${surahNumber}:`)).length;
}

function isPageRead(surah, page) {
  const readData = getReadPages();
  return Boolean(readData[`${surah}:${page}`]);
}

function updateStudyNavState() {
  const hasPages = state.pages.length > 0;
  elements.prevPage.disabled = !hasPages || state.currentPage <= 1;
  elements.nextPage.disabled = !hasPages || state.currentPage >= state.pages.length;
  elements.toggleRead.textContent = isPageRead(state.surahNumber, state.currentPage)
    ? "Mark Page Unread"
    : "Mark Page Read";
}

function updateReadProgress() {
  const count = getReadCountForSurah(state.surahNumber);
  elements.readProgress.textContent = state.pages.length
    ? `Read progress: ${count}/${state.pages.length} pages`
    : "";
}

function syncPlaybackButton() {
  elements.mobilePlayToggle.textContent = elements.audioPlayer.paused ? "▶" : "⏸";
}

function renderPage() {
  const page = state.pages[state.currentPage - 1] || [];
  const readBadge = isPageRead(state.surahNumber, state.currentPage)
    ? `<p class="read-flag">Read ✓</p>`
    : "";

  elements.bookPage.innerHTML = `
    <div>
      ${readBadge}
      ${page
        .map(
          (ayah) => `
          <section class="ayah ${state.currentPlayingAyah === ayah.numberInSurah ? "playing" : ""}">
            <p class="ayah-ar">${escapeHtml(ayah.ar)}</p>
            <p class="ayah-en">${escapeHtml(ayah.translated)}</p>
            <div class="ayah-meta">
              <span>Ayah ${ayah.numberInSurah}</span>
              <div>
                <button class="tiny-btn" data-action="play-ayah" data-ayah="${ayah.numberInSurah}" type="button">Play</button>
                <button class="tiny-btn" data-action="bookmark-ayah" data-ayah="${ayah.numberInSurah}" type="button">Bookmark</button>
              </div>
            </div>
          </section>
        `
        )
        .join("")}
    </div>
  `;

  elements.pageIndicator.textContent = `Page ${state.currentPage} / ${state.pages.length}`;
  elements.pageRange.value = String(state.currentPage || 1);
  updateReadProgress();
  updateStudyNavState();
}

function addBookmark(type, ayahNumber = null) {
  const data = getBookmarks();
  const created = new Date().toLocaleString();
  const label = ayahNumber
    ? `${state.surahName} - Ayah ${ayahNumber}`
    : `${state.surahName} - Page ${state.currentPage}`;

  data.unshift({
    id: makeId(),
    surahNumber: state.surahNumber,
    page: state.currentPage,
    ayah: ayahNumber,
    label,
    type,
    created
  });
  setBookmarks(data);
  renderBookmarks();
  showToast("Bookmark saved");
}

function removeBookmark(id) {
  const next = getBookmarks().filter((item) => item.id !== id);
  setBookmarks(next);
  renderBookmarks();
  showToast("Bookmark removed");
}

function clearBookmarks() {
  const current = getBookmarks();
  if (!current.length) {
    showToast("No bookmarks to clear");
    return;
  }
  const confirmed = window.confirm("Clear all bookmarks?");
  if (!confirmed) return;
  setBookmarks([]);
  renderBookmarks();
  showToast("All bookmarks cleared");
}

function renderBookmarks() {
  const bookmarks = getBookmarks();
  if (!bookmarks.length) {
    elements.bookmarksList.innerHTML = "<li>No bookmarks yet.</li>";
    return;
  }

  elements.bookmarksList.innerHTML = bookmarks
    .map(
      (bookmark) => `
      <li>
        <div class="bookmark-item-row">
          <button class="bookmark-item" data-action="goto-bookmark" data-id="${bookmark.id}" type="button">
            <span>
              <span class="bookmark-label">${escapeHtml(bookmark.label)}</span>
              <span class="bookmark-date">${escapeHtml(bookmark.created)}</span>
            </span>
          </button>
          <button class="bookmark-del" data-action="delete-bookmark" data-id="${bookmark.id}" type="button">Delete</button>
        </div>
      </li>
    `
    )
    .join("");
}

async function goToBookmark(id) {
  const bookmark = getBookmarks().find((item) => item.id === id);
  if (!bookmark) return;
  if (bookmark.surahNumber !== state.surahNumber) {
    elements.surahSelect.value = String(bookmark.surahNumber);
    await loadSurah(bookmark.surahNumber);
  }
  state.currentPage = bookmark.page;
  renderPage();
  switchTab("study", false);
  showToast("Moved to bookmark");
}

function buildAudioQueue(startAyah = 1) {
  const allAyahs = state.pages.flat();
  const startIndex = allAyahs.findIndex((a) => a.numberInSurah === startAyah);
  if (startIndex < 0) return false;
  state.ayahAudioQueue = allAyahs.map((a) => ({ ayah: a.numberInSurah, audio: a.audio }));
  state.queueIndex = startIndex;
  return true;
}

function playCurrentQueueItem() {
  const item = state.ayahAudioQueue[state.queueIndex];
  if (!item || !item.audio) {
    elements.playingStatus.textContent = "Nothing is playing.";
    syncPlaybackButton();
    return;
  }
  state.currentPlayingAyah = item.ayah;
  const pageForAyah = state.pages.findIndex((page) =>
    page.some((ayah) => ayah.numberInSurah === item.ayah)
  );
  if (pageForAyah >= 0) state.currentPage = pageForAyah + 1;
  renderPage();
  elements.audioPlayer.src = item.audio;
  elements.audioPlayer.play().catch(() => {
    elements.playingStatus.textContent = "Tap play again to allow audio.";
    syncPlaybackButton();
  });
  elements.playingStatus.textContent = `Surah ${state.surahNumber} - Ayah ${item.ayah}`;
  syncPlaybackButton();
}

function playAyah(ayahNumber) {
  if (!buildAudioQueue(ayahNumber)) return;
  playCurrentQueueItem();
}

function playSurahFromStart() {
  if (!buildAudioQueue(1)) return;
  playCurrentQueueItem();
}

function toggleMainPlayback() {
  if (!elements.audioPlayer.src) {
    playSurahFromStart();
    return;
  }
  if (elements.audioPlayer.paused) {
    elements.audioPlayer.play().catch(() => {});
  } else {
    elements.audioPlayer.pause();
  }
  syncPlaybackButton();
}

function switchTab(tab, showMessage = true) {
  state.activeTab = tab;
  const isStudy = tab === "study";
  elements.tabStudy.classList.toggle("active", isStudy);
  elements.tabMushaf.classList.toggle("active", !isStudy);
  elements.studyView.classList.toggle("active", isStudy);
  elements.mushafView.classList.toggle("active", !isStudy);
  applyMushafFocusMode();
  setSidebarOpen(false);
  if (showMessage) showToast(isStudy ? "Study mode" : "Mushaf mode");
}

function fitMushafTextToPage(target) {
  const textEl = target.querySelector(".mushaf-ayahs");
  if (!textEl) return;
  const pageNumberEl = target.querySelector(".mushaf-number");

  const mobileMode = isMobileView();
  const minSize = mobileMode ? 12.5 : 15;
  const maxSize = mobileMode ? 22 : 28;
  const minWidth = mobileMode ? 88 : 80;
  const maxWidth = mobileMode ? 97 : 92;
  const fillTarget = mobileMode ? 0.74 : 0.76;
  const fillCap = mobileMode ? 0.88 : 0.9;
  const sizeStep = 0.6;
  const widthStep = 0.8;

  let size = mobileMode ? 16 : 20;
  let width = maxWidth;
  textEl.style.fontSize = `${size}px`;
  textEl.style.maxWidth = `${width}%`;
  textEl.style.marginInline = "auto";

  const availableHeight = () => {
    const pageNumberHeight = pageNumberEl ? pageNumberEl.offsetHeight : 0;
    const safeBorderAndPadding = mobileMode ? 28 : 34;
    return Math.max(1, target.clientHeight - pageNumberHeight - safeBorderAndPadding);
  };
  const currentFill = () => target.scrollHeight / availableHeight();
  const isOverflowing = () => currentFill() > fillCap;

  // Grow text modestly until page looks filled but still leaves comfortable breathing space.
  let growGuard = 160;
  while (growGuard > 0 && currentFill() < fillTarget) {
    const prevSize = size;
    const prevWidth = width;

    if (size < maxSize) {
      size += sizeStep;
    } else if (width > minWidth) {
      width -= widthStep;
    } else {
      break;
    }

    textEl.style.fontSize = `${size}px`;
    textEl.style.maxWidth = `${width}%`;
    if (isOverflowing()) {
      size = prevSize;
      width = prevWidth;
      textEl.style.fontSize = `${size}px`;
      textEl.style.maxWidth = `${width}%`;
      break;
    }
    growGuard -= 1;
  }

  // Safety pass for dense pages.
  let shrinkGuard = 160;
  while (shrinkGuard > 0 && isOverflowing()) {
    if (size > minSize) {
      size -= sizeStep;
    } else if (width < maxWidth) {
      width += widthStep;
    } else {
      break;
    }
    textEl.style.fontSize = `${size}px`;
    textEl.style.maxWidth = `${width}%`;
    shrinkGuard -= 1;
  }
}

function renderMushafTextPage(target, pageNumber, ayahs) {
  if (!ayahs.length) {
    target.innerHTML = "<div class='mushaf-empty'>Page unavailable</div>";
    return;
  }
  const text = ayahs
    .map((ayah) => `${escapeHtml(ayah.text)} <span class="ayah-stop">۝${toArabicDigits(ayah.numberInSurah)}</span>`)
    .join(" ");
  target.innerHTML = `
    <p class="mushaf-ayahs">${text}</p>
    <span class="mushaf-number">${toArabicDigits(pageNumber)}</span>
  `;
  fitMushafTextToPage(target);
}

function getMushafScanPatternById(id) {
  return MUSHAF_SCAN_PATTERNS.find((pattern) => pattern.id === id) || null;
}

function buildMushafScanUrl(pageNumber) {
  const pattern = getMushafScanPatternById(state.mushafScanPattern);
  if (!pattern) return "";
  const pagePad = String(pageNumber).padStart(3, "0");
  return pattern.build(pageNumber, pagePad);
}

function canLoadImage(url) {
  return new Promise((resolve) => {
    const image = new Image();
    const timer = setTimeout(() => resolve(false), 3000);
    image.onload = () => {
      clearTimeout(timer);
      resolve(true);
    };
    image.onerror = () => {
      clearTimeout(timer);
      resolve(false);
    };
    image.src = url;
  });
}

async function ensureMushafScanPattern() {
  if (state.mushafScanChecked) return;
  state.mushafScanChecked = true;

  if (getMushafScanPatternById(state.mushafScanPattern)) {
    state.mushafUsingScan = true;
    return;
  }

  const probePage = 1;
  const probePad = String(probePage).padStart(3, "0");
  for (const pattern of MUSHAF_SCAN_PATTERNS) {
    const url = pattern.build(probePage, probePad);
    // eslint-disable-next-line no-await-in-loop
    const ok = await canLoadImage(url);
    if (ok) {
      state.mushafScanPattern = pattern.id;
      state.mushafUsingScan = true;
      localStorage.setItem(MUSHAF_SCAN_KEY, pattern.id);
      return;
    }
  }

  state.mushafUsingScan = false;
  state.mushafScanPattern = "";
}

function renderMushafPage(target, pageNumber, ayahs, scanUrl = "") {
  if (!scanUrl) {
    renderMushafTextPage(target, pageNumber, ayahs);
    return;
  }

  target.innerHTML = `
    <div class="mushaf-scan-wrap">
      <img class="mushaf-scan" src="${scanUrl}" alt="Mushaf page ${pageNumber}" loading="lazy" />
    </div>
    <span class="mushaf-number">${toArabicDigits(pageNumber)}</span>
  `;

  const image = target.querySelector(".mushaf-scan");
  if (!image) return;
  image.addEventListener(
    "error",
    () => {
      state.mushafUsingScan = false;
      state.mushafScanPattern = "";
      localStorage.removeItem(MUSHAF_SCAN_KEY);
      renderMushafTextPage(target, pageNumber, ayahs);
    },
    { once: true }
  );
}

async function getMushafPageData(pageNumber) {
  if (state.mushafCache[pageNumber]) return state.mushafCache[pageNumber];
  const endpoint = `${PAGE_API_ROOT}/${pageNumber}/quran-uthmani`;
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error("Could not load Mushaf page.");
  const payload = await response.json();
  const ayahs = payload?.data?.ayahs || [];
  state.mushafCache[pageNumber] = ayahs;
  return ayahs;
}

function updateMushafNavState(page, mobileMode) {
  const maxStart = mobileMode ? MAX_MUSHAF_PAGE : MAX_MUSHAF_PAGE - 1;
  elements.mushafPrev.disabled = state.isMushafLoading || page <= 1;
  elements.mushafNext.disabled = state.isMushafLoading || page >= maxStart;
  elements.mushafJumpBtn.disabled = state.isMushafLoading;
}

async function loadMushafSpread(pageNumber = state.mushafPage, withSound = false) {
  await ensureMushafScanPattern();
  const mobileMode = isMobileView();
  elements.mushafView.classList.toggle("mobile-mushaf", mobileMode);
  state.lastMushafMobileMode = mobileMode;

  const rightPage = mobileMode ? clampMushafPage(pageNumber) : normalizeOddPage(pageNumber);
  const leftPage = rightPage + 1;
  state.mushafPage = rightPage;

  state.isMushafLoading = true;
  updateMushafNavState(rightPage, mobileMode);
  renderLoading(elements.mushafRight, "Loading page...");
  elements.mushafLeft.innerHTML = mobileMode ? "" : "<div class='mushaf-empty'>Loading...</div>";

  const rightPromise = getMushafPageData(rightPage).catch(() => []);
  const leftPromise = !mobileMode && leftPage <= MAX_MUSHAF_PAGE
    ? getMushafPageData(leftPage).catch(() => [])
    : Promise.resolve([]);

  const [rightAyahs, leftAyahs] = await Promise.all([rightPromise, leftPromise]);
  const rightScanUrl = state.mushafUsingScan ? buildMushafScanUrl(rightPage) : "";
  const leftScanUrl = state.mushafUsingScan ? buildMushafScanUrl(leftPage) : "";
  renderMushafPage(elements.mushafRight, rightPage, rightAyahs, rightScanUrl);

  if (!mobileMode && leftPage <= MAX_MUSHAF_PAGE) {
    renderMushafPage(elements.mushafLeft, leftPage, leftAyahs, leftScanUrl);
  } else {
    elements.mushafLeft.innerHTML = "";
  }

  elements.mushafRange.step = mobileMode ? "1" : "2";
  elements.mushafRange.min = "1";
  elements.mushafRange.max = String(MAX_MUSHAF_PAGE);
  elements.mushafRange.value = String(rightPage);
  elements.mushafJump.value = String(rightPage);
  elements.mushafIndicator.textContent = mobileMode
    ? `Page ${rightPage} / ${MAX_MUSHAF_PAGE}`
    : `Pages ${rightPage}-${Math.min(leftPage, MAX_MUSHAF_PAGE)} / ${MAX_MUSHAF_PAGE}`;

  state.isMushafLoading = false;
  updateMushafNavState(rightPage, mobileMode);
  if (withSound) playPageFlipSound();
}

async function loadSurah(surahNumber) {
  state.surahNumber = surahNumber;
  elements.audioPlayer.pause();
  state.ayahAudioQueue = [];
  state.queueIndex = -1;
  state.currentPlayingAyah = null;
  elements.playingStatus.textContent = "Nothing is playing.";
  syncPlaybackButton();
  elements.surahTitle.textContent = "Loading Surah...";
  renderLoading(elements.bookPage, "Loading verses...");

  const translationByLanguage = {
    en: ["en.asad", "en.sahih", "en.pickthall"],
    ta: ["ta.tamil", "ta.rajab", "ta.baqavi"]
  };

  const translationCandidates = translationByLanguage[state.translation] || translationByLanguage.en;
  let payload = null;

  for (const translationEdition of translationCandidates) {
    try {
      const endpoint = `${API_ROOT}/${surahNumber}/editions/quran-uthmani,${translationEdition},ar.alafasy`;
      const response = await fetch(endpoint);
      if (!response.ok) continue;
      const parsed = await response.json();
      if (parsed?.data?.length >= 3) {
        payload = parsed;
        break;
      }
    } catch {
      // Keep trying fallbacks.
    }
  }

  if (!payload) {
    throw new Error("Unable to load translation edition for selected language.");
  }

  const [arText, translatedText, arAudio] = payload.data;
  const ayahs = arText.ayahs.map((verse, idx) => ({
    numberInSurah: verse.numberInSurah,
    ar: verse.text,
    translated: translatedText.ayahs[idx]?.text || "",
    audio: arAudio.ayahs[idx]?.audio || ""
  }));

  state.pages = chunkAyahs(ayahs);
  state.currentPage = 1;
  state.surahName = `${surahNumber}. ${arText.englishName}`;
  elements.surahTitle.textContent = `${state.surahName} (${arText.name})`;
  elements.pageRange.max = String(Math.max(state.pages.length, 1));
  elements.pageRange.value = "1";
  state.currentPlayingAyah = null;
  renderPage();
}

function togglePageRead() {
  const key = `${state.surahNumber}:${state.currentPage}`;
  const readData = getReadPages();
  if (readData[key]) {
    delete readData[key];
    showToast("Page marked unread");
  } else {
    readData[key] = new Date().toISOString();
    showToast("Page marked read");
  }
  setReadPages(readData);
  renderPage();
}

function goStudyPage(delta) {
  if (!state.pages.length) return;
  state.currentPage = Math.max(1, Math.min(state.pages.length, state.currentPage + delta));
  renderPage();
}

async function goMushafPage(delta, withSound = true) {
  const step = isMobileView() ? 1 : 2;
  const nextPage = state.mushafPage + step * delta;
  await loadMushafSpread(nextPage, withSound);
}

function shouldIgnoreShortcut(event) {
  const tag = (event.target?.tagName || "").toLowerCase();
  return tag === "input" || tag === "select" || tag === "textarea" || event.target?.isContentEditable;
}

function setupListeners() {
  elements.sidebarToggle.addEventListener("click", () => setSidebarOpen(true));
  elements.sidebarClose.addEventListener("click", () => setSidebarOpen(false));
  elements.sidebarOverlay.addEventListener("click", () => setSidebarOpen(false));

  elements.tabStudy.addEventListener("click", () => switchTab("study"));
  elements.tabMushaf.addEventListener("click", async () => {
    switchTab("mushaf");
    try {
      await loadMushafSpread(state.mushafPage);
    } catch {
      showToast("Could not load Mushaf pages");
    }
  });

  elements.surahSelect.addEventListener("change", async (e) => {
    try {
      await loadSurah(Number(e.target.value));
      showToast("Surah loaded");
    } catch {
      renderLoading(elements.bookPage, "Unable to load Surah.");
      showToast("Could not load Surah");
    }
  });

  elements.translationSelect.addEventListener("change", async (e) => {
    state.translation = e.target.value;
    try {
      await loadSurah(state.surahNumber);
      showToast(`Translation changed to ${state.translation === "ta" ? "Tamil" : "English"}`);
    } catch {
      renderLoading(elements.bookPage, "Unable to load translation.");
      showToast("Could not switch translation");
    }
  });

  elements.prevPage.addEventListener("click", () => goStudyPage(-1));
  elements.nextPage.addEventListener("click", () => goStudyPage(1));

  elements.pageRange.addEventListener("input", (e) => {
    state.currentPage = Number(e.target.value);
    renderPage();
  });

  elements.bookmarkPage.addEventListener("click", () => addBookmark("page"));
  elements.playFromStart.addEventListener("click", () => {
    playSurahFromStart();
    showToast("Recitation started");
  });
  elements.pauseAudio.addEventListener("click", () => {
    elements.audioPlayer.pause();
    syncPlaybackButton();
    showToast("Recitation paused");
  });
  elements.mobilePlayToggle.addEventListener("click", toggleMainPlayback);
  elements.toggleRead.addEventListener("click", togglePageRead);
  elements.clearBookmarks.addEventListener("click", clearBookmarks);

  elements.bookPage.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    const action = button.dataset.action;
    const ayahNum = Number(button.dataset.ayah);
    if (action === "play-ayah") {
      playAyah(ayahNum);
      showToast(`Playing Ayah ${ayahNum}`);
    }
    if (action === "bookmark-ayah") addBookmark("ayah", ayahNum);
  });

  elements.bookmarksList.addEventListener("click", async (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    const id = button.dataset.id;
    const action = button.dataset.action;
    if (action === "goto-bookmark") {
      try {
        await goToBookmark(id);
      } catch {
        showToast("Could not open bookmark");
      }
    }
    if (action === "delete-bookmark") removeBookmark(id);
  });

  elements.audioPlayer.addEventListener("ended", () => {
    state.queueIndex += 1;
    if (state.queueIndex < state.ayahAudioQueue.length) {
      playCurrentQueueItem();
      return;
    }
    state.currentPlayingAyah = null;
    elements.playingStatus.textContent = "Recitation completed.";
    renderPage();
    syncPlaybackButton();
  });
  elements.audioPlayer.addEventListener("play", syncPlaybackButton);
  elements.audioPlayer.addEventListener("pause", syncPlaybackButton);

  elements.mushafPrev.addEventListener("click", async () => {
    try {
      await goMushafPage(-1, true);
    } catch {
      showToast("Could not load previous page");
    }
  });

  elements.mushafNext.addEventListener("click", async () => {
    try {
      await goMushafPage(1, true);
    } catch {
      showToast("Could not load next page");
    }
  });

  elements.mushafRange.addEventListener("change", async (e) => {
    try {
      await loadMushafSpread(Number(e.target.value), true);
    } catch {
      showToast("Could not jump to page");
    }
  });

  elements.mushafJumpBtn.addEventListener("click", async () => {
    const nextPage = clampMushafPage(Number(elements.mushafJump.value));
    if (!nextPage) return;
    try {
      await loadMushafSpread(nextPage, true);
    } catch {
      showToast("Could not jump to page");
    }
  });

  elements.mushafJump.addEventListener("keydown", async (event) => {
    if (event.key !== "Enter") return;
    const nextPage = clampMushafPage(Number(elements.mushafJump.value));
    if (!nextPage) return;
    try {
      await loadMushafSpread(nextPage, true);
    } catch {
      showToast("Could not jump to page");
    }
  });

  document.addEventListener("keydown", async (event) => {
    if (shouldIgnoreShortcut(event)) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      if (state.activeTab === "study") goStudyPage(1);
      else await goMushafPage(1, true).catch(() => {});
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      if (state.activeTab === "study") goStudyPage(-1);
      else await goMushafPage(-1, true).catch(() => {});
    }
    if (event.key === " ") {
      event.preventDefault();
      toggleMainPlayback();
    }
    if (event.key.toLowerCase() === "b" && state.activeTab === "study") {
      addBookmark("page");
    }
  });

  window.addEventListener("resize", () => {
    applyMushafFocusMode();
    if (state.activeTab !== "mushaf") return;
    const mobileMode = isMobileView();
    if (state.lastMushafMobileMode !== mobileMode) {
      loadMushafSpread(state.mushafPage, false).catch(() => {});
      return;
    }
    fitMushafTextToPage(elements.mushafRight);
    if (!mobileMode) fitMushafTextToPage(elements.mushafLeft);
  });
}

async function boot() {
  populateSurahs();
  renderBookmarks();
  setupListeners();
  elements.surahSelect.value = "1";
  elements.translationSelect.value = "en";
  syncPlaybackButton();

  await loadSurah(1);
  await loadMushafSpread(1, false);
  switchTab("mushaf", false);
}

boot().catch(() => {
  renderLoading(elements.bookPage, "Could not load Quran data. Please check your internet connection.");
  showToast("Startup failed");
});
