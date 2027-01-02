'use strict';

const el = id => document.getElementById(id);
const LANG_KEY = 'sa-nitaqat-calc.language';
const STATE_KEY = 'sa-nitaqat-calc.state.v1';
const STATE_V2_KEY = 'sa-nitaqat-calc.state.v2';
const SCHEMA_VERSION = 2;

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastMsg = el('toastMsg');
const toastUndo = el('toastUndo');

let toastTimer = 0;
let undoHandler = null;
let currentLang = 'en';
let isDirtySinceLoad = false;

function hideToast() {
  clearTimeout(toastTimer);
  undoHandler = null;
  if (toastUndo) toastUndo.hidden = true;
  if (!toast) return;
  toast.classList.remove('show');
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

function showToast(message, durationMs = 1800, onUndo = null) {
  if (!toast || !toastMsg) return;
  clearTimeout(toastTimer);
  toastMsg.textContent = String(message ?? '');
  if (typeof onUndo === 'function') {
    undoHandler = onUndo;
    if (toastUndo) toastUndo.hidden = false;
  } else {
    undoHandler = null;
    if (toastUndo) toastUndo.hidden = true;
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(hideToast, onUndo ? 4500 : durationMs);
}

if (toastUndo) {
  toastUndo.onclick = () => {
    const fn = undoHandler;
    hideToast();
    if (fn) fn();
  };
}

function showFatalBanner() {
  const banner = el('fatalBanner');
  if (banner) banner.hidden = false;
}

window.addEventListener('error', showFatalBanner);
window.addEventListener('unhandledrejection', showFatalBanner);

const {
  LAW_META,
  REGIMES,
  SECTORS,
  isLawReviewDue,
  parseCount,
  clampInt,
  parseSarHalalas,
  formatSar,
  parsePctBps,
  formatPctFromBps,
  formatCutoffInputFromBps,
  classifyWage,
  computeSectorCutoffsBps,
  normalizeCutoffsBps,
  evaluateNitaqat
} = window.NitaqatCalc;

function sampleState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    activeTab: 'workforce',
    sectorId: 'retail',
    regimeId: 'current',
    saudiFull: 14,
    saudiHalf: 4,
    saudiZero: 1,
    expats: 35,
    saudiDisabled: 0,
    saudiPartTime: 0,
    customCutoffsBps: computeSectorCutoffsBps('retail', 54),
    wageCheckSar: '3500'
  };
}

function sanitizeState(parsed, schemaVer = SCHEMA_VERSION) {
  const fallback = sampleState();
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return fallback;
  return {
    schemaVersion: schemaVer,
    activeTab: ['workforce', 'result', 'cutoffs'].includes(parsed.activeTab) ? parsed.activeTab : 'workforce',
    sectorId: SECTORS[parsed.sectorId] ? parsed.sectorId : 'retail',
    regimeId: parsed.regimeId === 'phase2027' ? 'phase2027' : 'current',
    saudiFull: clampInt(parsed.saudiFull, 0),
    saudiHalf: clampInt(parsed.saudiHalf, 0),
    saudiZero: clampInt(parsed.saudiZero, 0),
    expats: clampInt(parsed.expats, 0),
    saudiDisabled: clampInt(parsed.saudiDisabled, 0),
    saudiPartTime: clampInt(parsed.saudiPartTime, 0),
    customCutoffsBps: parsed.customCutoffsBps
      ? normalizeCutoffsBps(parsed.customCutoffsBps)
      : computeSectorCutoffsBps('retail', 54),
    wageCheckSar: typeof parsed.wageCheckSar === 'string' ? parsed.wageCheckSar : '3500'
  };
}

function isValidV2State(s) {
  return Boolean(
    s && typeof s === 'object' && !Array.isArray(s) &&
    s.schemaVersion === SCHEMA_VERSION &&
    ['workforce', 'result', 'cutoffs'].includes(s.activeTab) &&
    SECTORS[s.sectorId] &&
    (s.regimeId === 'current' || s.regimeId === 'phase2027') &&
    Number.isInteger(s.saudiFull) && s.saudiFull >= 0 &&
    Number.isInteger(s.saudiHalf) && s.saudiHalf >= 0 &&
    Number.isInteger(s.saudiZero) && s.saudiZero >= 0 &&
    Number.isInteger(s.expats) && s.expats >= 0 &&
    Number.isInteger(s.saudiDisabled) && s.saudiDisabled >= 0 &&
    Number.isInteger(s.saudiPartTime) && s.saudiPartTime >= 0 &&
    s.customCutoffsBps && typeof s.customCutoffsBps === 'object' &&
    typeof s.wageCheckSar === 'string'
  );
}

const storageCtrl = window.CalculatorKit && typeof window.CalculatorKit.createRevisionSafeStorage === 'function'
  ? window.CalculatorKit.createRevisionSafeStorage({
      appId: 'sa-nitaqat-calc',
      legacyKey: STATE_KEY,
      v2Key: STATE_V2_KEY,
      targetSchemaVersion: SCHEMA_VERSION,
      defaultState: sampleState(),
      validateV2: isValidV2State,
      transformV1ToV2: v1 => sanitizeState(v1, SCHEMA_VERSION),
      projectV2ToV1: v2 => ({ lossless: true, v1State: sanitizeState(v2, 1) })
    })
  : null;

function loadState() {
  if (storageCtrl) {
    const loaded = storageCtrl.load();
    return sanitizeState(loaded && loaded.state, SCHEMA_VERSION);
  }
  const fallback = sampleState();
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return fallback;
    return sanitizeState(JSON.parse(raw), SCHEMA_VERSION);
  } catch {
    return fallback;
  }
}

let state = loadState();

function saveState() {
  if (storageCtrl) {
    const saved = storageCtrl.save(state);
    if (saved && saved.conflict && saved.externalState) {
      state = sanitizeState(saved.externalState, SCHEMA_VERSION);
      syncInputsFromState();
      renderAll();
    }
    return;
  }
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch {}
}

function isSafeToReload() {
  return !isDirtySinceLoad;
}
window.isSafeToReload = isSafeToReload;

el('fatalRecoverBtn').onclick = () => {
  try {
    localStorage.removeItem(STATE_KEY);
    localStorage.removeItem(STATE_V2_KEY);
    localStorage.removeItem(STATE_V2_KEY + '.mirror');
    localStorage.removeItem(STATE_V2_KEY + '.lock');
  } catch {}
  state = sampleState();
  if (storageCtrl) storageCtrl.load();
  saveState();
  const banner = el('fatalBanner');
  if (banner) banner.hidden = true;
  syncInputsFromState();
  renderAll();
};

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function bandTextKey(band) {
  switch (band) {
    case 'red': return 'bandRed';
    case 'low-green': return 'bandLowGreen';
    case 'mid-green': return 'bandMidGreen';
    case 'high-green': return 'bandHighGreen';
    case 'platinum': return 'bandPlatinum';
    default: return 'bandRed';
  }
}

function visaTextKey(band) {
  switch (band) {
    case 'red': return 'visaRed';
    case 'low-green': return 'visaLowGreen';
    case 'mid-green': return 'visaMidGreen';
    case 'high-green': return 'visaHighGreen';
    case 'platinum': return 'visaPlatinum';
    default: return 'visaRed';
  }
}

function formatTenths(tenths) {
  return (tenths / 10).toFixed(1);
}

function fillTemplate(str, vars) {
  return String(str).replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : ''));
}

function translate() {
  const code = choice || detectLanguage(navigator.languages, navigator.language);
  currentLang = messages[code] ? code : 'en';
  const t = messages[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (t[key] !== undefined) node.textContent = t[key];
  }
  for (const node of document.querySelectorAll('[data-html]')) {
    const key = node.dataset.html;
    if (t[key] !== undefined) node.innerHTML = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'sa-nitaqat-calc', v: ver, lang: currentLang });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  renderAll();
}

function syncInputsFromState() {
  el('sectorSelect').value = state.sectorId;
  el('regimeSelect').value = state.regimeId;
  el('saudiFull').value = String(state.saudiFull);
  el('saudiHalf').value = String(state.saudiHalf);
  el('saudiZero').value = String(state.saudiZero);
  el('expatCount').value = String(state.expats);
  el('saudiDisabled').value = String(state.saudiDisabled);
  el('saudiPartTime').value = String(state.saudiPartTime);
  el('wageCheckInput').value = state.wageCheckSar;
}

function setActiveTab(tabName) {
  state.activeTab = tabName;
  const map = {
    workforce: { tab: el('tabWorkforce'), panel: el('panelWorkforce') },
    result: { tab: el('tabResult'), panel: el('panelResult') },
    cutoffs: { tab: el('tabCutoffs'), panel: el('panelCutoffs') }
  };
  for (const [key, pair] of Object.entries(map)) {
    const active = key === tabName;
    pair.tab.setAttribute('aria-selected', active ? 'true' : 'false');
    pair.panel.classList.toggle('is-active', active);
  }
}

function renderWageHints(t) {
  const is2027 = state.regimeId === 'phase2027';
  el('saudiFullHint').textContent = is2027 ? t.saudiFullHint2027 : t.saudiFullHintCurrent;
  el('saudiHalfHint').textContent = is2027 ? t.saudiHalfHint2027 : t.saudiHalfHintCurrent;
  el('saudiZeroHint').textContent = is2027 ? t.saudiZeroHint2027 : t.saudiZeroHintCurrent;
}

function renderWageChecker(t) {
  const halalas = parseSarHalalas(el('wageCheckInput').value);
  const info = classifyWage(halalas, state.regimeId);
  const pill = el('wageCheckBadge');
  const textEl = el('wageCheckText');
  pill.className = 'credit-pill tabular ' + (info.tier === 'full' ? 'is-full' : info.tier === 'half' ? 'is-half' : 'is-zero');
  pill.textContent = info.tier === 'full' ? '1.0×' : info.tier === 'half' ? '0.5×' : '0×';

  if (info.tier === 'full') {
    textEl.textContent = fillTemplate(t.wageCheckFull, { min: formatSar(info.regime.fullMinHalalas) });
  } else if (info.tier === 'half') {
    textEl.textContent = fillTemplate(t.wageCheckHalf, { gap: formatSar(info.gapToFullHalalas) });
  } else {
    textEl.textContent = fillTemplate(t.wageCheckZero, {
      gap: formatSar(info.gapToHalfHalalas),
      gapFull: formatSar(info.gapToFullHalalas)
    });
  }
}

function renderGauge(res) {
  const { cutoffs, ratePct } = res;
  const maxScale = Math.max(55, Math.ceil(cutoffs.platinumBps / 100) + 12, Math.ceil(ratePct) + 6);
  const pLow = cutoffs.lowGreenBps / 100;
  const pMid = cutoffs.midGreenBps / 100;
  const pHigh = cutoffs.highGreenBps / 100;
  const pPlat = cutoffs.platinumBps / 100;

  el('segRed').style.width = ((pLow / maxScale) * 100).toFixed(2) + '%';
  el('segLow').style.width = (((pMid - pLow) / maxScale) * 100).toFixed(2) + '%';
  el('segMid').style.width = (((pHigh - pMid) / maxScale) * 100).toFixed(2) + '%';
  el('segHigh').style.width = (((pPlat - pHigh) / maxScale) * 100).toFixed(2) + '%';
  el('segPlat').style.width = (Math.max(0, (maxScale - pPlat) / maxScale) * 100).toFixed(2) + '%';

  const markerPct = Math.min(99, Math.max(1, (ratePct / maxScale) * 100));
  el('bandMarker').style.left = markerPct.toFixed(2) + '%';

  el('tickRed').textContent = '0%';
  el('tickLow').textContent = formatPctFromBps(cutoffs.lowGreenBps);
  el('tickMid').textContent = formatPctFromBps(cutoffs.midGreenBps);
  el('tickHigh').textContent = formatPctFromBps(cutoffs.highGreenBps);
  el('tickPlat').textContent = formatPctFromBps(cutoffs.platinumBps);
}

function renderAll() {
  const t = messages[currentLang] || messages.en;

  // Check R130 reviewDue banner
  const reviewBanner = el('lawReviewBanner');
  if (reviewBanner) reviewBanner.hidden = !isLawReviewDue();

  const is2027 = state.regimeId === 'phase2027';
  const mainDisc = el('mainDisclaimer');
  if (mainDisc) mainDisc.textContent = is2027 ? t.disclaimer2027 : t.disclaimer;
  const printNote = el('printHeaderNote');
  if (printNote) printNote.textContent = is2027 ? t.printHeaderNote2027 : t.printHeaderNote;

  renderWageHints(t);
  renderWageChecker(t);

  const invalid = ['saudiFull','saudiHalf','saudiZero','expatCount','saudiDisabled','saudiPartTime'].filter(id => {
    const field = el(id);
    const bad = parseCount(field.value) === null;
    field.setAttribute('aria-invalid', String(bad));
    return bad;
  });
  const blocked = invalid.length > 0;
  document.body.classList.toggle('invalid-count', blocked);
  el('countError').hidden = !blocked;
  el('countError').textContent = !blocked ? '' : currentLang === 'ar'
    ? 'أدخل عدداً صحيحاً من 0 إلى 999999 في كل خانة. استخدم 0 عند عدم وجود موظفين.'
    : 'Enter whole numbers from 0 to 999999. Use 0 for an empty group.';
  for (const id of ['tabResult','goToResultBtn','printReportBtn','copySummaryBtn']) el(id).disabled = blocked;
  if (blocked) {
    for (const id of ['bandBadge','mobileBandBadge','rateValue','mobileRateVal','ratioFraction']) el(id).textContent = '';
    return;
  }

  const res = evaluateNitaqat(state);
  const { counts, weights, cutoffs } = res;

  // Sync cutoff inputs unless currently focused
  const cutoffFields = [
    ['cutoffLowGreen', cutoffs.lowGreenBps],
    ['cutoffMidGreen', cutoffs.midGreenBps],
    ['cutoffHighGreen', cutoffs.highGreenBps],
    ['cutoffPlatinum', cutoffs.platinumBps]
  ];
  for (const [id, bps] of cutoffFields) {
    const inp = el(id);
    if (document.activeElement !== inp) {
      inp.value = formatCutoffInputFromBps(bps);
    }
  }

  const pctStr = res.ratePct.toFixed(2) + '%';
  const bandLabel = t[bandTextKey(res.band)];
  const bandClass = 'band-pill is-' + res.band;

  el('rateValue').textContent = pctStr;
  el('bandBadge').textContent = bandLabel;
  el('bandBadge').className = bandClass;
  el('mobileRateVal').textContent = pctStr;
  el('mobileBandBadge').textContent = bandLabel;
  el('mobileBandBadge').className = bandClass;

  el('ratioFraction').textContent = `${formatTenths(weights.weightedTenths)} / ${counts.totalWorkforce}`;
  renderGauge(res);

  el('visaStatusText').textContent = t[visaTextKey(res.band)];

  if (counts.totalWorkforce === 0) {
    el('bandVerdict').textContent = t.verdictEmpty;
  } else if (res.nextTarget) {
    const minWeightedTenths = Math.ceil((res.nextTarget.targetBps * counts.totalWorkforce) / 1000);
    const gapTenths = Math.max(1, minWeightedTenths - weights.weightedTenths);
    el('bandVerdict').textContent = fillTemplate(t.verdictGap, {
      pts: formatTenths(gapTenths),
      pct: formatPctFromBps(res.nextTarget.targetBps),
      band: t[bandTextKey(res.nextTarget.band)]
    });
  } else {
    const marginPct = Math.max(0, res.ratePct - cutoffs.platinumBps / 100).toFixed(2) + '%';
    el('bandVerdict').textContent = fillTemplate(t.verdictTop, {
      pct: formatPctFromBps(cutoffs.platinumBps),
      margin: marginPct
    });
  }

  // Breakdown
  el('bkFullVal').textContent = `${counts.saudiFull} → ${formatTenths(weights.fullPtsTenths)}`;
  el('bkHalfVal').textContent = `${counts.saudiHalf} → ${formatTenths(weights.halfPtsTenths)}`;
  el('bkZeroVal').textContent = `${counts.saudiZero} → 0.0`;
  el('bkExpatsVal').textContent = String(counts.expats);
  el('bkWeightedVal').textContent = formatTenths(weights.weightedTenths);
  el('bkTotalVal').textContent = String(counts.totalWorkforce);

  const disRow = el('bkDisabledRow');
  if (counts.saudiDisabled > 0) {
    disRow.hidden = false;
    el('bkDisabledVal').textContent = `${counts.saudiDisabled} (${weights.disabledAt4x}×4 + ${weights.disabledAt1x}×1) → ${formatTenths(weights.disabledPtsTenths)}`;
  } else {
    disRow.hidden = true;
  }
  const ptRow = el('bkPartTimeRow');
  if (counts.saudiPartTime > 0) {
    ptRow.hidden = false;
    el('bkPartTimeVal').textContent = `${counts.saudiPartTime} → ${formatTenths(weights.partTimePtsTenths)}`;
  } else {
    ptRow.hidden = true;
  }

  // Action Plan
  const planList = el('actionPlanList');
  planList.innerHTML = '';
  const items = [];
  const fullWageStr = formatSar(res.regime.fullMinHalalas);
  const halfWageStr = formatSar(res.regime.halfMinHalalas);

  if (counts.totalWorkforce === 0) {
    items.push(t.planNoWorkers);
  } else {
    if (res.nextTarget && res.hiresForNext !== null && res.hiresForNext > 0) {
      items.push(fillTemplate(t.planHireNext, {
        n: res.hiresForNext,
        minWage: fullWageStr,
        band: t[bandTextKey(res.nextTarget.band)]
      }));
    }
    if (res.band === 'red' && res.hiresForMidGreen !== null && res.hiresForMidGreen > res.hiresForNext) {
      items.push(fillTemplate(t.planHireMid, {
        n: res.hiresForMidGreen,
        pct: formatPctFromBps(cutoffs.midGreenBps)
      }));
    }
    if (res.nextTarget && res.upgradePlanNext && res.upgradePlanNext.possible) {
      const up = res.upgradePlanNext;
      if (up.upgradeZero > 0 && up.upgradeHalf > 0) {
        items.push(fillTemplate(t.planUpgradeBoth, {
          zero: up.upgradeZero,
          half: up.upgradeHalf,
          minWage: fullWageStr
        }));
      } else if (up.upgradeHalf > 0) {
        items.push(fillTemplate(t.planUpgradeHalfOnly, {
          half: up.upgradeHalf,
          minWage: fullWageStr,
          cost: formatSar(up.maxHalfCostHalalas),
          band: t[bandTextKey(res.nextTarget.band)]
        }));
      } else if (up.upgradeZero > 0) {
        items.push(fillTemplate(t.planUpgradeZeroOnly, {
          zero: up.upgradeZero,
          minWage: fullWageStr,
          band: t[bandTextKey(res.nextTarget.band)]
        }));
      }
    }
    if (res.band !== 'red') {
      if (res.band !== 'low-green') {
        items.push(fillTemplate(t.planExpatHeadroomMid, { n: res.expatHeadroomMid }));
      }
      items.push(fillTemplate(t.planExpatHeadroomLow, { n: res.expatHeadroomLow }));
    }
    if (counts.saudiZero > 0) {
      items.push(fillTemplate(t.planZeroWarning, {
        n: counts.saudiZero,
        halfMin: halfWageStr
      }));
    }
  }

  for (const text of items) {
    const li = document.createElement('li');
    li.textContent = text;
    planList.appendChild(li);
  }
}

function bindCountInput(inputId, minusId, plusId, key) {
  const inp = el(inputId);
  const updateVal = nextVal => {
    isDirtySinceLoad = true;
    state[key] = clampInt(nextVal, 0);
    inp.value = String(state[key]);
    saveState();
    renderAll();
  };
  inp.addEventListener('input', () => {
    isDirtySinceLoad = true;
    const count = parseCount(inp.value);
    if (count === null) { renderAll(); return; }
    state[key] = count;
    saveState();
    renderAll();
  });
  inp.setAttribute('aria-describedby', 'countError');
  inp.addEventListener('blur', () => {
    if (parseCount(inp.value) !== null) inp.value = String(state[key]);
  });
  if (minusId) {
    el(minusId).onclick = () => updateVal(state[key] - 1);
  }
  if (plusId) {
    el(plusId).onclick = () => updateVal(state[key] + 1);
  }
}

bindCountInput('saudiFull', 'saudiFullMinus', 'saudiFullPlus', 'saudiFull');
bindCountInput('saudiHalf', 'saudiHalfMinus', 'saudiHalfPlus', 'saudiHalf');
bindCountInput('saudiZero', 'saudiZeroMinus', 'saudiZeroPlus', 'saudiZero');
bindCountInput('expatCount', 'expatCountMinus', 'expatCountPlus', 'expats');
bindCountInput('saudiDisabled', null, null, 'saudiDisabled');
bindCountInput('saudiPartTime', null, null, 'saudiPartTime');

el('sectorSelect').onchange = e => {
  isDirtySinceLoad = true;
  const nextSector = e.target.value;
  if (nextSector === 'custom' && state.sectorId !== 'custom') {
    const total = state.saudiFull + state.saudiHalf + state.saudiZero + state.expats + state.saudiDisabled + state.saudiPartTime;
    state.customCutoffsBps = computeSectorCutoffsBps(state.sectorId, total);
  }
  state.sectorId = nextSector;
  saveState();
  renderAll();
};

el('regimeSelect').onchange = e => {
  isDirtySinceLoad = true;
  state.regimeId = e.target.value === 'phase2027' ? 'phase2027' : 'current';
  saveState();
  renderAll();
};

function bindCutoffInput(id, field) {
  const inp = el(id);
  inp.addEventListener('input', () => {
    isDirtySinceLoad = true;
    if (state.sectorId !== 'custom') {
      const total = state.saudiFull + state.saudiHalf + state.saudiZero + state.expats + state.saudiDisabled + state.saudiPartTime;
      state.customCutoffsBps = computeSectorCutoffsBps(state.sectorId, total);
      state.sectorId = 'custom';
      el('sectorSelect').value = 'custom';
    }
    const bps = parsePctBps(inp.value, state.customCutoffsBps[field]);
    state.customCutoffsBps = { ...state.customCutoffsBps, [field]: bps };
    saveState();
    renderAll();
  });
  inp.addEventListener('blur', () => {
    state.customCutoffsBps = normalizeCutoffsBps(state.customCutoffsBps);
    saveState();
    renderAll();
  });
}

bindCutoffInput('cutoffLowGreen', 'lowGreenBps');
bindCutoffInput('cutoffMidGreen', 'midGreenBps');
bindCutoffInput('cutoffHighGreen', 'highGreenBps');
bindCutoffInput('cutoffPlatinum', 'platinumBps');

el('resetCutoffsBtn').onclick = () => {
  if (state.sectorId === 'custom') state.sectorId = 'retail';
  const total = state.saudiFull + state.saudiHalf + state.saudiZero + state.expats + state.saudiDisabled + state.saudiPartTime;
  state.customCutoffsBps = computeSectorCutoffsBps(state.sectorId, total);
  el('sectorSelect').value = state.sectorId;
  saveState();
  renderAll();
  showToast((messages[currentLang] || messages.en).cutoffsResetToast);
};

el('wageCheckInput').addEventListener('input', () => {
  state.wageCheckSar = el('wageCheckInput').value;
  saveState();
  renderWageChecker(messages[currentLang] || messages.en);
});

el('loadSampleBtn').onclick = () => {
  const prev = structuredClone(state);
  state = sampleState();
  saveState();
  syncInputsFromState();
  renderAll();
  const t = messages[currentLang] || messages.en;
  showToast(t.sampleLoaded, 4500, () => {
    state = prev;
    saveState();
    syncInputsFromState();
    renderAll();
    showToast(t.restoredToast);
  });
};

el('clearAllBtn').onclick = () => {
  const prev = structuredClone(state);
  state.saudiFull = 0;
  state.saudiHalf = 0;
  state.saudiZero = 0;
  state.expats = 0;
  state.saudiDisabled = 0;
  state.saudiPartTime = 0;
  saveState();
  syncInputsFromState();
  renderAll();
  const t = messages[currentLang] || messages.en;
  showToast(t.clearedToast, 4500, () => {
    state = prev;
    saveState();
    syncInputsFromState();
    renderAll();
    showToast(t.restoredToast);
  });
};

el('tabWorkforce').onclick = () => { setActiveTab('workforce'); saveState(); };
el('tabResult').onclick = () => { setActiveTab('result'); saveState(); };
el('tabCutoffs').onclick = () => { setActiveTab('cutoffs'); saveState(); };
el('goToResultBtn').onclick = () => { setActiveTab('result'); saveState(); };

el('printReportBtn').onclick = () => {
  if (typeof window.print === 'function') window.print();
};

el('copySummaryBtn').onclick = async () => {
  const t = messages[currentLang] || messages.en;
  const res = evaluateNitaqat(state);
  const is2027 = state.regimeId === 'phase2027';
  const summary = [
    `${t.appName} (${is2027 ? '2027+ Preview' : LAW_META.taxYear})`,
    `${t[bandTextKey(res.band)]}: ${res.ratePct.toFixed(2)}% (${formatTenths(res.weights.weightedTenths)} / ${res.counts.totalWorkforce})`,
    `${t.bkFull}: ${res.counts.saudiFull} | ${t.bkHalf}: ${res.counts.saudiHalf} | ${t.bkZero}: ${res.counts.saudiZero} | ${t.bkExpats}: ${res.counts.expats}`,
    el('bandVerdict').textContent,
    is2027 ? t.disclaimer2027 : t.disclaimer
  ].join('\n');
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(summary);
      showToast(t.summaryCopied);
      return;
    }
    const area = document.createElement('textarea');
    area.value = summary;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.summaryCopied : t.copyFailed);
  } catch {
    showToast(t.copyFailed);
  }
};

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(LANG_KEY, choice);
    else localStorage.removeItem(LANG_KEY);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => {
  if (!choice) translate();
});

el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang] || messages.en;
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = t.appName;
    const text = url ? `${t.shareSummary}\n${url}` : t.shareSummary;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: t.shareSummary, url } : { title, text: t.shareSummary });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        showToast(t.shareCopied);
        return;
      }
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

syncInputsFromState();
setActiveTab(state.activeTab);
translate();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  function getFields() {
    var form = document.querySelector('main form') || document.querySelector('form') || document.querySelector('main') || document.body;
    if (!form) return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = v.closest('.kpi, .kpi-card, .metric, div');
      var lblEl = card ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1) {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = /^https?:$/.test(location.protocol);
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = document.documentElement.lang || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn) return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      btn.disabled = !!copyBtn.disabled;
      new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
        .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (navigator.share) {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      area.focus();
      area.select();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(initShareResult, 0); });
  else setTimeout(initShareResult, 0);
})();
