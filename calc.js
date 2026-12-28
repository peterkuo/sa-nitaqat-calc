'use strict';

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.NitaqatCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const LAW_META = Object.freeze({
    region: 'SA',
    taxYear: '2025-2026',
    effectiveFrom: '2025-01-01',
    reviewDue: '2027-04-25',
    authority: 'Ministry of Human Resources and Social Development (MHRSD) / Qiwa',
    officialUrl: 'https://www.hrsd.gov.sa/'
  });

  // Wage thresholds stored in integer halalas (1 SAR = 100 halalas) for zero-drift comparisons.
  const REGIMES = Object.freeze({
    current: Object.freeze({
      id: 'current',
      fullMinHalalas: 400000, // SAR 4,000.00
      halfMinHalalas: 300000  // SAR 3,000.00
    }),
    phase2027: Object.freeze({
      id: 'phase2027',
      fullMinHalalas: 500000, // SAR 5,000.00 (Ministerial Decision 88444, Apr 25 2027)
      halfMinHalalas: 400000  // SAR 4,000.00
    })
  });

  // Representative MHRSD Nitaqat Mutawar logarithmic curves: y = max(floor, m * ln(x) + c)
  // Users can pick a sector preset or enter exact Qiwa thresholds directly.
  const SECTORS = Object.freeze({
    retail: Object.freeze({
      id: 'retail',
      m: 3.6,
      c: [9.0, 13.5, 19.0, 26.0],
      floors: [12, 16, 22, 28]
    }),
    construction: Object.freeze({
      id: 'construction',
      m: 2.4,
      c: [2.0, 5.5, 10.0, 16.0],
      floors: [5, 8, 13, 19]
    }),
    it: Object.freeze({
      id: 'it',
      m: 3.8,
      c: [10.5, 15.0, 21.0, 28.0],
      floors: [15, 20, 26, 33]
    }),
    hospitality: Object.freeze({
      id: 'hospitality',
      m: 3.2,
      c: [6.5, 11.0, 16.5, 23.0],
      floors: [10, 14, 20, 26]
    }),
    manufacturing: Object.freeze({
      id: 'manufacturing',
      m: 3.0,
      c: [5.0, 9.5, 15.0, 21.5],
      floors: [8, 12, 18, 24]
    }),
    healthcare: Object.freeze({
      id: 'healthcare',
      m: 3.5,
      c: [9.5, 14.0, 20.0, 27.0],
      floors: [12, 17, 23, 30]
    }),
    professional: Object.freeze({
      id: 'professional',
      m: 4.0,
      c: [12.0, 16.5, 22.5, 30.0],
      floors: [15, 20, 26, 34]
    }),
    custom: Object.freeze({
      id: 'custom',
      m: 0,
      c: [20, 25, 30, 38],
      floors: [20, 25, 30, 38]
    })
  });

  const BANDS = Object.freeze(['red', 'low-green', 'mid-green', 'high-green', 'platinum']);

  function parseReviewDueUtc(isoDate = LAW_META.reviewDue) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || '').trim());
    if (!match) return Number.POSITIVE_INFINITY;
    return Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 0, 0, 0, 0);
  }

  function isLawReviewDue(nowMs = Date.now()) {
    const dueMs = parseReviewDueUtc(LAW_META.reviewDue);
    return Number.isFinite(nowMs) && nowMs >= dueMs;
  }

  function parseCount(raw) {
    const digits = String(raw ?? '').trim().replace(/[٠-٩]/g, c => String(c.charCodeAt(0) - 0x660));
    return /^[0-9]+$/.test(digits) && Number(digits) <= 999999 ? Number(digits) : null;
  }

  function clampInt(val, min = 0, max = 999999) {
    const n = Number.parseInt(String(val ?? '').replace(/[^\d-]/g, ''), 10);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function parseSarHalalas(raw) {
    if (typeof raw === 'number') {
      if (!Number.isFinite(raw) || raw < 0) return 0;
      return Math.min(99999999900, Math.round(raw * 100));
    }
    const cleaned = String(raw ?? '').replace(/[^\d.,]/g, '').trim();
    if (!cleaned) return 0;
    const lastDot = cleaned.lastIndexOf('.');
    const lastComma = cleaned.lastIndexOf(',');
    let normalized = cleaned;
    if (lastComma > lastDot && cleaned.length - lastComma <= 3) {
      normalized = cleaned.replaceAll('.', '').replace(',', '.');
    } else {
      normalized = cleaned.replaceAll(',', '');
    }
    const parsed = Number.parseFloat(normalized);
    if (!Number.isFinite(parsed) || parsed < 0) return 0;
    return Math.min(99999999900, Math.round(parsed * 100));
  }

  function formatSar(halalas, showDecimals = false) {
    const safe = Math.max(0, Math.round(Number(halalas) || 0));
    const sar = safe / 100;
    const digits = showDecimals || (safe % 100 !== 0) ? 2 : 0;
    return 'SAR ' + sar.toLocaleString('en-US', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  }

  function parsePctBps(raw, fallbackBps = 0) {
    if (typeof raw === 'number') {
      if (!Number.isFinite(raw)) return fallbackBps;
      return Math.min(10000, Math.max(0, Math.round(raw * 100)));
    }
    const cleaned = String(raw ?? '').replace(/[^\d.,]/g, '').replace(',', '.').trim();
    if (!cleaned) return fallbackBps;
    const num = Number.parseFloat(cleaned);
    if (!Number.isFinite(num)) return fallbackBps;
    return Math.min(10000, Math.max(0, Math.round(num * 100)));
  }

  function formatPctFromBps(bps) {
    const safe = Math.max(0, Math.round(bps));
    return (safe % 10 === 0 ? (safe / 100).toFixed(1) : (safe / 100).toFixed(2)) + '%';
  }

  function formatCutoffInputFromBps(bps) {
    const safe = Math.max(0, Math.round(bps));
    return safe % 10 === 0 ? (safe / 100).toFixed(1) : (safe / 100).toFixed(2);
  }

  function classifyWage(salaryHalalas, regimeId = 'current') {
    const regime = REGIMES[regimeId] || REGIMES.current;
    const halalas = Math.max(0, Math.round(Number(salaryHalalas) || 0));
    if (halalas >= regime.fullMinHalalas) {
      return {
        tier: 'full',
        weightTenths: 10,
        gapToHalfHalalas: 0,
        gapToFullHalalas: 0,
        regime
      };
    }
    if (halalas >= regime.halfMinHalalas) {
      return {
        tier: 'half',
        weightTenths: 5,
        gapToHalfHalalas: 0,
        gapToFullHalalas: regime.fullMinHalalas - halalas,
        regime
      };
    }
    return {
      tier: 'zero',
      weightTenths: 0,
      gapToHalfHalalas: regime.halfMinHalalas - halalas,
      gapToFullHalalas: regime.fullMinHalalas - halalas,
      regime
    };
  }

  function computeSectorCutoffsBps(sectorId, totalWorkforce) {
    const sector = SECTORS[sectorId] || SECTORS.retail;
    if (sector.id === 'custom') {
      return {
        lowGreenBps: sector.floors[0] * 100,
        midGreenBps: sector.floors[1] * 100,
        highGreenBps: sector.floors[2] * 100,
        platinumBps: sector.floors[3] * 100
      };
    }
    const x = Math.max(1, totalWorkforce);
    const lnx = Math.log(x);
    const raw = sector.c.map((cVal, idx) => {
      const pct = Math.max(sector.floors[idx], sector.m * lnx + cVal);
      return Math.min(9900, Math.max(0, Math.round(pct * 10) * 10));
    });
    return normalizeCutoffsBps({
      lowGreenBps: raw[0],
      midGreenBps: raw[1],
      highGreenBps: raw[2],
      platinumBps: raw[3]
    });
  }

  function normalizeCutoffsBps(cutoffs) {
    const low = Math.min(9700, Math.max(100, Math.round(cutoffs.lowGreenBps ?? 1500)));
    const mid = Math.min(9800, Math.max(low + 100, Math.round(cutoffs.midGreenBps ?? 2000)));
    const high = Math.min(9900, Math.max(mid + 100, Math.round(cutoffs.highGreenBps ?? 2600)));
    const plat = Math.min(10000, Math.max(high + 100, Math.round(cutoffs.platinumBps ?? 3300)));
    return { lowGreenBps: low, midGreenBps: mid, highGreenBps: high, platinumBps: plat };
  }

  function fullCreditHiresNeeded(weightedTenths, totalWorkforce, targetBps) {
    if (targetBps <= 0) return 0;
    if (weightedTenths * 1000 >= targetBps * totalWorkforce) return 0;
    if (targetBps >= 10000) return null;
    let h = Math.ceil((targetBps * totalWorkforce - weightedTenths * 1000) / (10000 - targetBps));
    if (h < 0) h = 0;
    while ((weightedTenths + 10 * h) * 1000 < targetBps * (totalWorkforce + h)) h++;
    while (h > 0 && (weightedTenths + 10 * (h - 1)) * 1000 >= targetBps * (totalWorkforce + (h - 1))) h--;
    return h;
  }

  function maxAdditionalExpats(weightedTenths, totalWorkforce, floorBps) {
    if (totalWorkforce <= 0 || floorBps <= 0) return 0;
    if (weightedTenths * 1000 < floorBps * totalWorkforce) return 0;
    let e = Math.floor((weightedTenths * 1000) / floorBps) - totalWorkforce;
    if (e < 0) e = 0;
    while (weightedTenths * 1000 >= floorBps * (totalWorkforce + e + 1)) e++;
    while (e > 0 && weightedTenths * 1000 < floorBps * (totalWorkforce + e)) e--;
    return e;
  }

  function computeUpgradePlan(weightedTenths, totalWorkforce, saudiHalf, saudiZero, targetBps, regime) {
    if (totalWorkforce <= 0 || weightedTenths * 1000 >= targetBps * totalWorkforce) {
      return { possible: true, upgradeZero: 0, upgradeHalf: 0, neededTenths: 0, minMonthlyCostHalalas: 0 };
    }
    const minWeightedTenths = Math.ceil((targetBps * totalWorkforce) / 1000);
    let deficitTenths = Math.max(0, minWeightedTenths - weightedTenths);
    while ((weightedTenths + deficitTenths) * 1000 < targetBps * totalWorkforce) deficitTenths++;

    // Upgrading an existing half-credit Saudi adds +5 tenths for at most (fullMin - halfMin) SAR/mo.
    // Upgrading an existing zero-credit Saudi adds +10 tenths (1.0 point), costing at least (fullMin - (halfMin - 100)) if just below 3k, or fullMin/2.
    // Prioritize upgrading half-credit workers first when 1 half upgrade (<= SAR 1,000/mo) covers a 0.5 deficit, otherwise zero-credit (+1.0).
    let rem = deficitTenths;
    let upZero = 0;
    let upHalf = 0;
    const availHalf = saudiHalf;
    const availZero = saudiZero;

    if (rem % 10 === 5 && availHalf > 0) {
      upHalf += 1;
      rem -= 5;
    }
    while (rem >= 10 && upZero < availZero) {
      upZero += 1;
      rem -= 10;
    }
    while (rem > 0 && upHalf < availHalf) {
      upHalf += 1;
      rem = Math.max(0, rem - 5);
    }
    while (rem > 0 && upZero < availZero) {
      upZero += 1;
      rem = Math.max(0, rem - 10);
    }

    const possible = rem === 0;
    // Conservative min/max monthly payroll impact estimate per upgrade in integer halalas:
    // Half -> Full max gap is (fullMin - halfMin) = SAR 1,000; Zero -> Full min gap is > SAR 1,000.
    const stepPerHalfHalalas = regime.fullMinHalalas - regime.halfMinHalalas;
    const stepPerZeroMinHalalas = regime.fullMinHalalas - regime.halfMinHalalas + 100; // at least SAR 1,000.01
    const minMonthlyCostHalalas = upHalf * 100 + upZero * stepPerZeroMinHalalas;
    const maxHalfCostHalalas = upHalf * stepPerHalfHalalas;

    return {
      possible,
      upgradeZero: upZero,
      upgradeHalf: upHalf,
      neededTenths: deficitTenths,
      minMonthlyCostHalalas,
      maxHalfCostHalalas
    };
  }

  function evaluateNitaqat(rawInput = {}) {
    const saudiFull = clampInt(rawInput.saudiFull, 0);
    const saudiHalf = clampInt(rawInput.saudiHalf, 0);
    const saudiZero = clampInt(rawInput.saudiZero, 0);
    const expats = clampInt(rawInput.expats, 0);
    const saudiDisabled = clampInt(rawInput.saudiDisabled, 0);
    const saudiPartTime = clampInt(rawInput.saudiPartTime, 0);
    const regimeId = rawInput.regimeId === 'phase2027' ? 'phase2027' : 'current';
    const regime = REGIMES[regimeId];
    const sectorId = SECTORS[rawInput.sectorId] ? rawInput.sectorId : 'retail';

    const totalSaudis = saudiFull + saudiHalf + saudiZero + saudiDisabled + saudiPartTime;
    const totalWorkforce = totalSaudis + expats;

    // MHRSD disability multiplier cap: up to 10% of total workforce (or 1 if workforce < 10) counts at 4.0x; excess counts at 1.0x.
    const disabledCap = totalWorkforce >= 10 ? Math.floor(totalWorkforce / 10) : (totalWorkforce > 0 ? 1 : 0);
    const disabledAt4x = Math.min(saudiDisabled, disabledCap);
    const disabledAt1x = Math.max(0, saudiDisabled - disabledAt4x);

    const fullPtsTenths = saudiFull * 10;
    const halfPtsTenths = saudiHalf * 5;
    const disabledPtsTenths = disabledAt4x * 40 + disabledAt1x * 10;
    const partTimePtsTenths = saudiPartTime * 5;
    const weightedTenths = fullPtsTenths + halfPtsTenths + disabledPtsTenths + partTimePtsTenths;

    const cutoffs = sectorId === 'custom' && rawInput.customCutoffsBps
      ? normalizeCutoffsBps(rawInput.customCutoffsBps)
      : computeSectorCutoffsBps(sectorId, totalWorkforce);

    // Exact integer comparison: (weightedTenths / (10 * totalWorkforce)) * 10000 >= cutoffBps
    // Equivalent to: weightedTenths * 1000 >= cutoffBps * totalWorkforce
    let band = 'red';
    if (totalWorkforce > 0) {
      const lhs = weightedTenths * 1000;
      if (lhs >= cutoffs.platinumBps * totalWorkforce) band = 'platinum';
      else if (lhs >= cutoffs.highGreenBps * totalWorkforce) band = 'high-green';
      else if (lhs >= cutoffs.midGreenBps * totalWorkforce) band = 'mid-green';
      else if (lhs >= cutoffs.lowGreenBps * totalWorkforce) band = 'low-green';
      else band = 'red';
    }

    const ratePct = totalWorkforce > 0 ? (weightedTenths * 10) / totalWorkforce : 0;
    const rateBps = totalWorkforce > 0 ? Math.round((weightedTenths * 1000) / totalWorkforce) : 0;

    // Next tier target & Safe Mid-Green target
    const nextBandMap = {
      'red': { band: 'low-green', targetBps: cutoffs.lowGreenBps },
      'low-green': { band: 'mid-green', targetBps: cutoffs.midGreenBps },
      'mid-green': { band: 'high-green', targetBps: cutoffs.highGreenBps },
      'high-green': { band: 'platinum', targetBps: cutoffs.platinumBps },
      'platinum': null
    };
    const nextTarget = nextBandMap[band];
    const hiresForNext = nextTarget ? fullCreditHiresNeeded(weightedTenths, totalWorkforce, nextTarget.targetBps) : 0;
    const hiresForMidGreen = band === 'red'
      ? fullCreditHiresNeeded(weightedTenths, totalWorkforce, cutoffs.midGreenBps)
      : (band === 'low-green' ? hiresForNext : 0);

    const upgradePlanNext = nextTarget
      ? computeUpgradePlan(weightedTenths, totalWorkforce, saudiHalf, saudiZero, nextTarget.targetBps, regime)
      : null;

    const expatHeadroomLow = maxAdditionalExpats(weightedTenths, totalWorkforce, cutoffs.lowGreenBps);
    const expatHeadroomMid = maxAdditionalExpats(weightedTenths, totalWorkforce, cutoffs.midGreenBps);

    return {
      sectorId,
      regimeId,
      regime,
      counts: {
        saudiFull,
        saudiHalf,
        saudiZero,
        expats,
        saudiDisabled,
        saudiPartTime,
        totalSaudis,
        totalWorkforce
      },
      weights: {
        fullPtsTenths,
        halfPtsTenths,
        disabledPtsTenths,
        disabledAt4x,
        disabledAt1x,
        disabledCap,
        partTimePtsTenths,
        weightedTenths
      },
      ratePct,
      rateBps,
      band,
      cutoffs,
      nextTarget,
      hiresForNext,
      hiresForMidGreen,
      upgradePlanNext,
      expatHeadroomLow,
      expatHeadroomMid
    };
  }

  return {
    LAW_META,
    REGIMES,
    SECTORS,
    BANDS,
    parseReviewDueUtc,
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
    fullCreditHiresNeeded,
    maxAdditionalExpats,
    evaluateNitaqat
  };
});
