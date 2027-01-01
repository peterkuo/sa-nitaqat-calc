'use strict';

// Compatibility adapter powered by calculator-kit deterministic engine (calc-kit.js + calc-descriptor.js).
(function (root, factory) {
  let Kit = root.CalculatorKit;
  let Descriptor = root.CalculatorDescriptor;
  if ((!Kit || !Descriptor) && typeof require === 'function') {
    Kit = Kit || require('./calc-kit.js');
    Descriptor = Descriptor || require('./calc-descriptor.js');
  }
  const api = factory(Kit, Descriptor);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.NitaqatCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Kit, Descriptor) {
  if (!Kit || !Descriptor) {
    throw new Error('Missing CalculatorKit or CalculatorDescriptor runtime bundle.');
  }

  const engine = Kit.createCalculatorEngine(Descriptor);
  const DEFAULT_EVAL_DATE = Descriptor.LAW_META.effectiveFrom || '2025-01-01';
  const P = Descriptor.params.sa2025_2026;

  const LAW_META = Object.freeze({
    region: Descriptor.LAW_META.region,
    jurisdiction: Descriptor.LAW_META.jurisdiction,
    taxYear: Descriptor.LAW_META.taxYear,
    effectiveFrom: Descriptor.LAW_META.effectiveFrom,
    effectiveTo: Descriptor.LAW_META.effectiveTo,
    reviewDue: Descriptor.LAW_META.reviewDue,
    authority: Descriptor.LAW_META.authority,
    officialUrl: Descriptor.LAW_META.officialUrl,
    checkedAt: Descriptor.LAW_META.checkedAt,
    timeZone: Descriptor.LAW_META.timeZone,
    sources: Descriptor.LAW_META.sources,
    exclusions: Descriptor.LAW_META.exclusions,
    assumptions: Descriptor.LAW_META.assumptions
  });

  const REGIMES = Object.freeze({
    current: Object.freeze({
      id: 'current',
      fullMinHalalas: Number(P.currentFullMinHalalas),
      halfMinHalalas: Number(P.currentHalfMinHalalas)
    }),
    phase2027: Object.freeze({
      id: 'phase2027',
      fullMinHalalas: Number(P.phase2027FullMinHalalas),
      halfMinHalalas: Number(P.phase2027HalfMinHalalas)
    })
  });

  const SECTOR_SLOPES = Object.freeze({
    retail: 3.6,
    construction: 2.4,
    it: 3.8,
    hospitality: 3.2,
    manufacturing: 3.0,
    healthcare: 3.5,
    professional: 4.0,
    custom: 0
  });

  const SECTORS = Object.freeze(
    Object.fromEntries(
      Object.entries(P.sectorOffsets).map(([id, row]) => [
        id,
        Object.freeze({
          id,
          m: SECTOR_SLOPES[id] ?? 0,
          c: [Number(row.cLowBps) / 100, Number(row.cMidBps) / 100, Number(row.cHighBps) / 100, Number(row.cPlatBps) / 100],
          floors: [Number(row.floorLowBps) / 100, Number(row.floorMidBps) / 100, Number(row.floorHighBps) / 100, Number(row.floorPlatBps) / 100]
        })
      ])
    )
  );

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

  function halalasToDecimalString(halalas) {
    const safe = Math.min(99999999900, Math.max(0, Math.round(Number(halalas) || 0)));
    const whole = Math.floor(safe / 100);
    const frac = String(safe % 100).padStart(2, '0');
    return `${whole}.${frac}`;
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

  function clampBpsInput(val, fallback) {
    const raw = val === undefined || val === null ? fallback : Number(val);
    if (!Number.isFinite(raw)) return fallback;
    return Math.min(10000, Math.max(0, Math.round(raw)));
  }

  function evalEngine(input) {
    const res = engine.evaluate(input, { evaluationDate: DEFAULT_EVAL_DATE });
    if (!res.actionsAllowed || !res.snapshot) {
      throw new Error(`CalculatorKit evaluation failed (${res.errorField || 'input'}): ${res.reason}`);
    }
    return res.snapshot.outputs;
  }

  function classifyWage(salaryHalalas, regimeId = 'current') {
    const normalizedRegime = regimeId === 'phase2027' ? 'phase2027' : 'current';
    const out = evalEngine({
      saudiFull: '0',
      saudiHalf: '0',
      saudiZero: '0',
      expats: '0',
      saudiDisabled: '0',
      saudiPartTime: '0',
      sectorId: 'retail',
      regimeId: normalizedRegime,
      wageCheckHalalas: halalasToDecimalString(salaryHalalas)
    });
    return {
      tier: out.wageTier,
      weightTenths: Number(out.wageWeightTenths),
      gapToHalfHalalas: Number(out.wageGapToHalfHalalas),
      gapToFullHalalas: Number(out.wageGapToFullHalalas),
      regime: REGIMES[normalizedRegime]
    };
  }

  function normalizeCutoffsBps(cutoffs = {}) {
    const out = evalEngine({
      saudiFull: '0',
      saudiHalf: '0',
      saudiZero: '0',
      expats: '0',
      saudiDisabled: '0',
      saudiPartTime: '0',
      sectorId: 'custom',
      regimeId: 'current',
      customLowGreenBps: String(clampBpsInput(cutoffs.lowGreenBps, 1500)),
      customMidGreenBps: String(clampBpsInput(cutoffs.midGreenBps, 2000)),
      customHighGreenBps: String(clampBpsInput(cutoffs.highGreenBps, 2600)),
      customPlatinumBps: String(clampBpsInput(cutoffs.platinumBps, 3300))
    });
    return {
      lowGreenBps: Number(out.lowGreenBps),
      midGreenBps: Number(out.midGreenBps),
      highGreenBps: Number(out.highGreenBps),
      platinumBps: Number(out.platinumBps)
    };
  }

  function computeSectorCutoffsBps(sectorId, totalWorkforce) {
    const safeSector = SECTORS[sectorId] ? sectorId : 'retail';
    const clampedN = Math.min(6 * 999999, Math.max(0, Math.round(Number(totalWorkforce) || 0)));
    if (safeSector === 'custom') {
      const sec = SECTORS.custom;
      return {
        lowGreenBps: sec.floors[0] * 100,
        midGreenBps: sec.floors[1] * 100,
        highGreenBps: sec.floors[2] * 100,
        platinumBps: sec.floors[3] * 100
      };
    }
    const maxSingle = 999999;
    let rem = clampedN;
    const take = () => {
      const v = Math.min(maxSingle, rem);
      rem -= v;
      return String(v);
    };
    const out = evalEngine({
      saudiFull: take(),
      saudiHalf: take(),
      saudiZero: take(),
      expats: take(),
      saudiDisabled: take(),
      saudiPartTime: take(),
      sectorId: safeSector,
      regimeId: 'current'
    });
    return {
      lowGreenBps: Number(out.lowGreenBps),
      midGreenBps: Number(out.midGreenBps),
      highGreenBps: Number(out.highGreenBps),
      platinumBps: Number(out.platinumBps)
    };
  }

  function fullCreditHiresNeeded(weightedTenths, totalWorkforce, targetBps) {
    const W = BigInt(Math.round(Number(weightedTenths) || 0));
    const N = BigInt(Math.round(Number(totalWorkforce) || 0));
    const T = BigInt(Math.round(Number(targetBps) || 0));
    if (T <= 0n || W * 1000n >= T * N) return 0;
    if (T >= 10000n) return null;
    const num = T * N - W * 1000n;
    const den = 10000n - T;
    return Number((num + den - 1n) / den);
  }

  function maxAdditionalExpats(weightedTenths, totalWorkforce, floorBps) {
    const W = BigInt(Math.round(Number(weightedTenths) || 0));
    const N = BigInt(Math.round(Number(totalWorkforce) || 0));
    const F = BigInt(Math.round(Number(floorBps) || 0));
    if (N <= 0n || F <= 0n || W * 1000n < F * N) return 0;
    const maxN = (W * 1000n) / F;
    return maxN > N ? Number(maxN - N) : 0;
  }

  function evaluateNitaqat(rawInput = {}) {
    const saudiFull = clampInt(rawInput.saudiFull, 0);
    const saudiHalf = clampInt(rawInput.saudiHalf, 0);
    const saudiZero = clampInt(rawInput.saudiZero, 0);
    const expats = clampInt(rawInput.expats, 0);
    const saudiDisabled = clampInt(rawInput.saudiDisabled, 0);
    const saudiPartTime = clampInt(rawInput.saudiPartTime, 0);
    const regimeId = rawInput.regimeId === 'phase2027' ? 'phase2027' : 'current';
    const sectorId = SECTORS[rawInput.sectorId] ? rawInput.sectorId : 'retail';

    const custom = sectorId === 'custom' && rawInput.customCutoffsBps
      ? rawInput.customCutoffsBps
      : { lowGreenBps: 2000, midGreenBps: 2500, highGreenBps: 3000, platinumBps: 3800 };

    const out = evalEngine({
      saudiFull: String(saudiFull),
      saudiHalf: String(saudiHalf),
      saudiZero: String(saudiZero),
      expats: String(expats),
      saudiDisabled: String(saudiDisabled),
      saudiPartTime: String(saudiPartTime),
      sectorId,
      regimeId,
      customLowGreenBps: String(clampBpsInput(custom.lowGreenBps, 2000)),
      customMidGreenBps: String(clampBpsInput(custom.midGreenBps, 2500)),
      customHighGreenBps: String(clampBpsInput(custom.highGreenBps, 3000)),
      customPlatinumBps: String(clampBpsInput(custom.platinumBps, 3800))
    });

    const totalWorkforce = Number(out.totalWorkforce);
    const weightedTenths = Number(out.weightedTenths);
    const band = out.band;
    const nextTarget = out.nextBand === 'none'
      ? null
      : { band: out.nextBand, targetBps: Number(out.nextTargetBps) };

    const hiresForNext = nextTarget
      ? (out.hiresForNextPossible ? Number(out.hiresForNext) : null)
      : 0;

    const upgradePlanNext = nextTarget
      ? {
          possible: Boolean(out.upgradePossible),
          upgradeZero: Number(out.upgradeZero),
          upgradeHalf: Number(out.upgradeHalf),
          neededTenths: Number(out.upgradeNeededTenths),
          minMonthlyCostHalalas: Number(out.upgradeMinMonthlyCostHalalas),
          maxHalfCostHalalas: Number(out.upgradeMaxHalfCostHalalas)
        }
      : null;

    return {
      sectorId,
      regimeId,
      regime: REGIMES[regimeId],
      counts: {
        saudiFull,
        saudiHalf,
        saudiZero,
        expats,
        saudiDisabled,
        saudiPartTime,
        totalSaudis: Number(out.totalSaudis),
        totalWorkforce
      },
      weights: {
        fullPtsTenths: Number(out.fullPtsTenths),
        halfPtsTenths: Number(out.halfPtsTenths),
        disabledPtsTenths: Number(out.disabledPtsTenths),
        disabledAt4x: Number(out.disabledAt4x),
        disabledAt1x: Number(out.disabledAt1x),
        disabledCap: Number(out.disabledCap),
        partTimePtsTenths: Number(out.partTimePtsTenths),
        weightedTenths
      },
      ratePct: totalWorkforce > 0 ? (weightedTenths * 10) / totalWorkforce : 0,
      rateBps: Number(out.rateBps),
      band,
      cutoffs: {
        lowGreenBps: Number(out.lowGreenBps),
        midGreenBps: Number(out.midGreenBps),
        highGreenBps: Number(out.highGreenBps),
        platinumBps: Number(out.platinumBps)
      },
      nextTarget,
      hiresForNext,
      hiresForMidGreen: Number(out.hiresForMidGreen),
      upgradePlanNext,
      expatHeadroomLow: Number(out.expatHeadroomLow),
      expatHeadroomMid: Number(out.expatHeadroomMid)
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
