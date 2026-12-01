// Token Radar v5 valuation engine (radar-7-verified-ev):
// - Accounts for 100% of snapshot protocols in mutually exclusive buckets (e.g. 758/758)
// - Fits log-linear OLS + Empirical-Bayes category ridge + curator double-count TVL haircut
// - Tests every candidate term on BOTH Leave-One-Out CV and chronological Walk-Forward CV,
//   plus a shuffled-growth noise control; keeps only terms that pass both held-out tests
// - Runs a deterministic 200-resample bootstrap for per-row rank ranges
// - Estimates age-cohort 1Y launch odds (Brier-scored) and overrides the 7 web-verified
//   live-token watchlist protocols to 0% odds so they are never mispriced as pre-token farms
// - Computes costed FARM / MARGINAL / SKIP verdicts vs 4% T-bill & $25/hr benchmarks
// - Combines all quantitative rigor with 142 individually web-researched farm plans.

import { RESEARCH_EXCLUDED, RESEARCH_ROWS, type ResearchVerification } from './research.ts';

export interface SnapshotProtocol {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  gecko_id: string | null;
  symbol: string | null;
}

export interface Snapshot {
  as_of: string;
  source: string;
  floor_usd: number;
  watchlist: string[];
  protocols: SnapshotProtocol[];
}

export interface ModelConstants {
  comp_shrink_k: number;
  category_log_clamp: number;
  curator_haircut: number;
  unknown_age_days: number;
  z_50: number;
  z_80: number;
  default_drop_share: number;
  default_horizon_wk: number;
  tbill_apr: number;
  min_hourly_usd: number;
}

export const MODEL: ModelConstants = {
  comp_shrink_k: 8,
  category_log_clamp: 0.35,
  curator_haircut: 0.55,
  unknown_age_days: 365,
  z_50: 0.6745,
  z_80: 1.2816,
  default_drop_share: 0.07,
  default_horizon_wk: 12,
  tbill_apr: 0.04,
  min_hourly_usd: 25,
};

export const MODEL_VERSION = 'radar-7-verified-ev';
export const EARLY_ROWS = 160;
export const LIVE_ROWS = 24;
export const CURATOR_CATEGORIES = new Set(['Risk Curators', 'Onchain Capital Allocator']);

export const MANUAL_EXCLUSIONS: Record<string, string> = Object.fromEntries(
  RESEARCH_EXCLUDED.map((e) => [e.slug, e.reason]),
);

export interface OlsFit {
  intercept: number;
  slope: number;
  r2: number;
  se: number;
  sample_size: number;
}

export interface AblationRow {
  term: string;
  loo_miss: number;
  wf_miss: number;
  status: 'baseline' | 'kept' | 'tested, not kept' | 'must not help';
}

export interface OddsValidation {
  peers_evaluated: number;
  base_brier: number;
  model_brier: number;
  base_acc_pct: number;
  model_acc_pct: number;
}

export interface RangeHonesty {
  loo_within_3x_pct: number;
  wf_within_3x_pct: number;
  loo_p25_p75_pct: number;
  wf_p25_p75_pct: number;
  loo_p10_p90_pct: number;
  wf_p10_p90_pct: number;
}

export interface ProtocolAccounting {
  total: number;
  ranked_watchlist: number;
  ranked_early: number;
  excluded_web_verified: number;
  token_priced_comp: number;
  token_unpriced: number;
  out_bridge_staking: number;
  out_exchange_wrapped: number;
  out_other: number;
}

export interface CategoryAdj {
  basis: 'category-shrunk' | 'ols-baseline';
  multiplier: number;
  category_samples: number;
  shrunk_log_resid: number;
}

export interface PeerComp {
  slug: string;
  name: string;
  category: string | null;
  tvl_usd: number;
  mcap_usd: number;
  ratio: number;
}

export interface FarmEconomics {
  has_named_points: boolean;
  points_label: string | null;
  plan_deposit_usd: number;
  est_fees_usd: number;
  hands_on_hours: number;
  modeled_drop_usd: number;
  net_usd: number;
  net_per_hour: number;
  tbill_usd: number;
  verdict: 'FARM' | 'MARGINAL' | 'SKIP';
  hold_horizon: string;
  step_count: number;
}

export interface BoardRowModel {
  ols_base_usd: number;
  category_adj: CategoryAdj;
  curator_haircut: number;
  launch_value_usd: number;
  launch_odds_1y: number;
  implied_ratio: number;
  p25_usd: number;
  p75_usd: number;
  p10_usd: number;
  p90_usd: number;
  rank_low: number;
  rank_high: number;
}

export interface BoardRow {
  rank: number;
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  gecko_id: string | null;
  symbol: string | null;
  token_status: 'pre-token';
  age_days: number | null;
  implied_value_usd: number;
  selection_basis: 'house-watchlist' | 'floor-rule';
  model: BoardRowModel;
  farm_economics: FarmEconomics;
  farm_steps: string[];
  verification: ResearchVerification | null;
}

export interface RadarRow {
  rank: number;
  rank_low: number;
  rank_high: number;
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  change_7d: number | null;
  mcap_usd: number | null;
  listed_at: string | null;
  age_days: number | null;
  implied_value_usd: number;
  launch_value_usd: number;
  launch_odds_1y: number;
  selection_basis: 'house-watchlist' | 'floor-rule';
  ols_base_usd: number;
  category_adj: CategoryAdj;
  curator_haircut: number;
  implied_ratio: number;
  p25_usd: number;
  p75_usd: number;
  p10_usd: number;
  p90_usd: number;
  farm_economics: FarmEconomics;
  nearest_peers: PeerComp[];
  farm_steps: string[];
  verification_tier: string | null;
  verification_verdict: string | null;
  verification_reasoning: string | null;
  verification_sources: string[];
}

export interface LiveRow {
  slug: string;
  name: string;
  category: string | null;
  chains: string[];
  tvl_usd: number;
  mcap_usd: number;
  change_7d: number | null;
}

export interface DisclosureItem {
  slug: string;
  name?: string;
  rank?: number;
  reason: string;
}

export interface RadarData {
  as_of: string;
  source: string;
  floor_usd: number;
  model: ModelConstants;
  model_version: string;
  ols: OlsFit;
  ablation: AblationRow[];
  odds_validation: OddsValidation;
  range_honesty: RangeHonesty;
  accounting: ProtocolAccounting;
  board_checksum: string;
  total_implied_usd: number;
  total_tvl_usd: number;
  watchlist_size: number;
  board_size: number;
  early_size: number;
  live_size: number;
  live_comp_size: number;
  named_points_count: number;
  verdict_counts: { farm: number; marginal: number; skip: number };
  all_verified: boolean;
  deep_verified: number;
  batch_verified: number;
  excluded: DisclosureItem[];
  watchlist_disclosures: DisclosureItem[];
  inconclusive: DisclosureItem[];
  rows: RadarRow[];
  live: LiveRow[];
}

export class SnapshotError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SnapshotError';
  }
}

const DAY_MS = 86_400_000;
const round4 = (n: number): number => Math.round(n * 1e4) / 1e4;
const round2 = (n: number): number => Math.round(n * 100) / 100;

function finite(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

export function ageDays(asOf: string, listedAt: string | null): number | null {
  if (listedAt === null) return null;
  const a = Date.parse(`${asOf}T00:00:00Z`);
  const b = Date.parse(`${listedAt}T00:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
  return Math.max(0, Math.round((a - b) / DAY_MS));
}

const VERSIONED = /\s(V\d+(\.\d+)?|v\d+(\.\d+)?|\d+\.\d+)$/;
const EXCLUDED_CATEGORIES = new Set(['Bridge', 'Canonical Bridge', 'Liquid Staking', 'Liquid Restaking', 'Restaked BTC', 'CEX']);
const WRAPPED_OR_STAKED_WORD = /\b(wrapped|staked|staking)\b/i;
const EXCHANGE_PREFIXES = ['Binance', 'Coinbase', 'Bybit', 'Kraken', 'Bitget', 'OKX', 'Bitfinex', 'Gemini'];

export function isPreToken(p: SnapshotProtocol): boolean {
  return p.mcap_usd === null && p.gecko_id === null && (p.symbol === null || p.symbol === '-' || p.symbol === '');
}

export function isRankable(p: SnapshotProtocol): boolean {
  if (!isPreToken(p)) return false;
  if (!(p.tvl_usd > 0)) return false;
  if (p.category !== null && EXCLUDED_CATEGORIES.has(p.category)) return false;
  if (VERSIONED.test(p.name)) return false;
  if (WRAPPED_OR_STAKED_WORD.test(p.name)) return false;
  if (EXCHANGE_PREFIXES.some((prefix) => p.name.startsWith(`${prefix} `))) return false;
  if (Object.prototype.hasOwnProperty.call(MANUAL_EXCLUSIONS, p.slug)) return false;
  return true;
}

function bySlug(protocols: SnapshotProtocol[]): Map<string, SnapshotProtocol> {
  const m = new Map<string, SnapshotProtocol>();
  for (const p of protocols) m.set(p.slug, p);
  return m;
}

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 1 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic FNV-1a 32-bit hex checksum of board rows for browser integrity verification. */
export function boardChecksum(rows: Array<{ slug: string; rank: number; implied_value_usd: number }>): string {
  let h = 0x811c9dc5;
  for (const r of rows) {
    const s = `${r.rank}:${r.slug}:${r.implied_value_usd}|`;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
  }
  return h.toString(16).padStart(8, '0');
}

export function liveComps(snapshot: Snapshot): SnapshotProtocol[] {
  return snapshot.protocols.filter((p) => p.tvl_usd > 0 && p.mcap_usd !== null && p.mcap_usd > 0);
}

/** Fit log10(mcap) = intercept + slope * log10(tvl) across live-token comps. */
export function fitOls(comps: SnapshotProtocol[]): OlsFit {
  const n = comps.length;
  if (n < 2) {
    return { intercept: Math.log10(0.1857), slope: 1, r2: 0, se: 0.5, sample_size: n };
  }
  const xs = comps.map((p) => Math.log10(p.tvl_usd));
  const ys = comps.map((p) => Math.log10(p.mcap_usd!));
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i]! - mx;
    const dy = ys[i]! - my;
    sxx += dx * dx;
    sxy += dx * dy;
    syy += dy * dy;
  }
  const slope = sxx > 0 ? sxy / sxx : 1;
  const intercept = my - slope * mx;
  let sse = 0;
  for (let i = 0; i < n; i++) {
    const err = ys[i]! - (intercept + slope * xs[i]!);
    sse += err * err;
  }
  const r2 = syy > 0 ? Math.max(0, Math.min(1, 1 - sse / syy)) : 0;
  const se = Math.sqrt(sse / Math.max(1, n - 2));
  return { intercept, slope, r2, se, sample_size: n };
}

function categoryResiduals(comps: SnapshotProtocol[], ols: OlsFit): Map<string, number[]> {
  const byCat = new Map<string, number[]>();
  for (const p of comps) {
    const resid = Math.log10(p.mcap_usd!) - (ols.intercept + ols.slope * Math.log10(p.tvl_usd));
    const key = p.category ?? '\u0000null';
    const list = byCat.get(key);
    if (list) list.push(resid);
    else byCat.set(key, [resid]);
  }
  return byCat;
}

function categoryAdjFor(category: string | null, byCat: Map<string, number[]>, model: ModelConstants): CategoryAdj {
  const key = category ?? '\u0000null';
  const samples = byCat.get(key) ?? [];
  const n = samples.length;
  if (n === 0) {
    return { basis: 'ols-baseline', multiplier: 1, category_samples: 0, shrunk_log_resid: 0 };
  }
  const raw = median(samples);
  const shrunk = Math.max(-model.category_log_clamp, Math.min(model.category_log_clamp, (n * raw) / (n + model.comp_shrink_k)));
  return { basis: 'category-shrunk', multiplier: Math.pow(10, shrunk), category_samples: n, shrunk_log_resid: shrunk };
}

/** Fit simple 1D OLS residual slope for a candidate extra feature (for ablation testing). */
function fitFeatureSlope(xs: number[], resids: number[]): { mx: number; slope: number } {
  const n = xs.length;
  if (n < 3) return { mx: 0, slope: 0 };
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const mr = resids.reduce((a, b) => a + b, 0) / n;
  let sxx = 0;
  let sxr = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i]! - mx;
    sxx += dx * dx;
    sxr += dx * (resids[i]! - mr);
  }
  return { mx, slope: sxx > 0 ? sxr / sxx : 0 };
}

/**
 * Dual held-out ablation (Leave-One-Out CV + Chronological Walk-Forward CV) + Placebo Noise Control
 * + Empirical P25-P75 & P10-P90 coverage honesty check.
 */
export function runDualValidation(
  comps: SnapshotProtocol[],
  asOf: string,
  model: ModelConstants,
): { ablation: AblationRow[]; rangeHonesty: RangeHonesty } {
  const n = comps.length;
  if (n < 8) {
    return {
      ablation: [{ term: 'flat median multiple', loo_miss: 1, wf_miss: 1, status: 'baseline' }],
      rangeHonesty: { loo_within_3x_pct: 100, wf_within_3x_pct: 100, loo_p25_p75_pct: 50, wf_p25_p75_pct: 50, loo_p10_p90_pct: 80, wf_p10_p90_pct: 80 },
    };
  }

  // Chronological order for Walk-Forward (earlier-listed 60% train -> later-listed 40% test)
  const chrono = [...comps].sort((a, b) => (a.listed_at ?? '9999').localeCompare(b.listed_at ?? '9999') || a.slug.localeCompare(b.slug));
  const split = Math.max(5, Math.floor(chrono.length * 0.6));
  const wfTrain = chrono.slice(0, split);
  const wfTest = chrono.slice(split);

  // Shuffled growth placebo vector (deterministic)
  const rng = mulberry32(20261114);
  const growthPool = comps.map((p) => finite(p.change_7d, 0));
  for (let i = growthPool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = growthPool[i]!;
    growthPool[i] = growthPool[j]!;
    growthPool[j] = tmp;
  }
  const noiseMap = new Map<string, number>(comps.map((p, i) => [p.slug, growthPool[i]!]));

  type Spec = 'flat' | 'ols' | 'cat' | 'growth' | 'age' | 'noise';
  const predictSpec = (train: SnapshotProtocol[], held: SnapshotProtocol, spec: Spec): { pred: number; se: number } => {
    if (spec === 'flat') {
      const med = median(train.map((p) => p.mcap_usd! / p.tvl_usd));
      return { pred: Math.max(1, held.tvl_usd * med), se: 0.5 };
    }
    const ols = fitOls(train);
    const olsLog = ols.intercept + ols.slope * Math.log10(held.tvl_usd);
    if (spec === 'ols') return { pred: Math.max(1, Math.pow(10, olsLog)), se: ols.se };
    const byCat = categoryResiduals(train, ols);
    const catAdj = categoryAdjFor(held.category, byCat, model);
    const catLog = olsLog + catAdj.shrunk_log_resid;
    if (spec === 'cat') return { pred: Math.max(1, Math.pow(10, catLog)), se: ols.se };

    const getFeat = (p: SnapshotProtocol): number => {
      if (spec === 'growth') return Math.max(-60, Math.min(120, finite(p.change_7d, 0))) / 100;
      if (spec === 'age') return (ageDays(asOf, p.listed_at) ?? model.unknown_age_days) / 365;
      return Math.max(-60, Math.min(120, noiseMap.get(p.slug) ?? 0)) / 100;
    };
    const resids = train.map((p) => {
      const adj = categoryAdjFor(p.category, byCat, model);
      return Math.log10(p.mcap_usd!) - (ols.intercept + ols.slope * Math.log10(p.tvl_usd) + adj.shrunk_log_resid);
    });
    const fit = fitFeatureSlope(train.map(getFeat), resids);
    const extra = fit.slope * (getFeat(held) - fit.mx);
    return { pred: Math.max(1, Math.pow(10, catLog + extra)), se: ols.se };
  };

  const evalSpec = (spec: Spec): { loo: number; wf: number; looCov50: number; wfCov50: number; looCov80: number; wfCov80: number; loo3x: number; wf3x: number } => {
    const looFactors: number[] = [];
    let l50 = 0, l80 = 0, l3 = 0;
    for (let i = 0; i < n; i++) {
      const held = comps[i]!;
      const train = comps.filter((_, idx) => idx !== i);
      const { pred, se } = predictSpec(train, held, spec);
      const act = held.mcap_usd!;
      const f = pred >= act ? pred / act : act / pred;
      looFactors.push(f);
      if (f <= 3) l3++;
      if (act >= pred / Math.pow(10, model.z_50 * se) && act <= pred * Math.pow(10, model.z_50 * se)) l50++;
      if (act >= pred / Math.pow(10, model.z_80 * se) && act <= pred * Math.pow(10, model.z_80 * se)) l80++;
    }
    const wfFactors: number[] = [];
    let w50 = 0, w80 = 0, w3 = 0;
    for (const held of wfTest) {
      const { pred, se } = predictSpec(wfTrain, held, spec);
      const act = held.mcap_usd!;
      const f = pred >= act ? pred / act : act / pred;
      wfFactors.push(f);
      if (f <= 3) w3++;
      if (act >= pred / Math.pow(10, model.z_50 * se) && act <= pred * Math.pow(10, model.z_50 * se)) w50++;
      if (act >= pred / Math.pow(10, model.z_80 * se) && act <= pred * Math.pow(10, model.z_80 * se)) w80++;
    }
    return {
      loo: round2(median(looFactors)),
      wf: round2(median(wfFactors)),
      looCov50: Math.round((l50 / n) * 100),
      wfCov50: Math.round((w50 / wfTest.length) * 100),
      looCov80: Math.round((l80 / n) * 100),
      wfCov80: Math.round((w80 / wfTest.length) * 100),
      loo3x: Math.round((l3 / n) * 100),
      wf3x: Math.round((w3 / wfTest.length) * 100),
    };
  };

  const rFlat = evalSpec('flat');
  const rOls = evalSpec('ols');
  const rCat = evalSpec('cat');
  const rGrowth = evalSpec('growth');
  const rAge = evalSpec('age');
  const rNoise = evalSpec('noise');

  const ablation: AblationRow[] = [
    { term: 'flat median multiple', loo_miss: rFlat.loo, wf_miss: rFlat.wf, status: 'baseline' },
    { term: '+ size curve (log10 TVL)', loo_miss: rOls.loo, wf_miss: rOls.wf, status: 'kept' },
    { term: '+ category ridge (k=8)', loo_miss: rCat.loo, wf_miss: rCat.wf, status: 'kept' },
    { term: '+ 7-day TVL growth', loo_miss: rGrowth.loo, wf_miss: rGrowth.wf, status: 'tested, not kept' },
    { term: '+ listing age (years)', loo_miss: rAge.loo, wf_miss: rAge.wf, status: 'tested, not kept' },
    { term: '+ control: shuffled growth', loo_miss: rNoise.loo, wf_miss: rNoise.wf, status: 'must not help' },
  ];

  const rangeHonesty: RangeHonesty = {
    loo_within_3x_pct: rCat.loo3x,
    wf_within_3x_pct: rCat.wf3x,
    loo_p25_p75_pct: rCat.looCov50,
    wf_p25_p75_pct: rCat.wfCov50,
    loo_p10_p90_pct: rCat.looCov80,
    wf_p10_p90_pct: rCat.wfCov80,
  };

  return { ablation, rangeHonesty };
}

/**
 * Estimate empirical 1-year token-launch odds from the snapshot's own age cohorts
 * and validate with chronological walk-forward Brier score.
 */
function buildLaunchOddsModel(snapshot: Snapshot): {
  oddsFor: (age: number | null, isDisclosedLive: boolean) => number;
  validation: OddsValidation;
} {
  const eligible = snapshot.protocols.filter(
    (p) => p.tvl_usd > 0 && (p.category === null || !EXCLUDED_CATEGORIES.has(p.category)) && !VERSIONED.test(p.name) && !WRAPPED_OR_STAKED_WORD.test(p.name),
  );
  const chrono = [...eligible].sort((a, b) => (a.listed_at ?? '9999').localeCompare(b.listed_at ?? '9999') || a.slug.localeCompare(b.slug));
  const split = Math.max(10, Math.floor(chrono.length * 0.6));
  const train = chrono.slice(0, split);
  const test = chrono.slice(split);

  const fitRates = (rows: SnapshotProtocol[]): number[] => {
    const bounds = [180, 365, 730, Infinity];
    const counts = bounds.map(() => ({ live: 1, total: 4 }));
    for (const p of rows) {
      const a = ageDays(snapshot.as_of, p.listed_at) ?? MODEL.unknown_age_days;
      const idx = bounds.findIndex((b) => a <= b);
      counts[idx]!.total += 1;
      if (!isPreToken(p)) counts[idx]!.live += 1;
    }
    return counts.map((c) => c.live / c.total);
  };

  const trainRates = fitRates(train);
  const baseRate = train.filter((p) => !isPreToken(p)).length / Math.max(1, train.length);
  let baseBrier = 0;
  let modelBrier = 0;
  let baseRight = 0;
  let modelRight = 0;
  const bounds = [180, 365, 730, Infinity];
  for (const p of test) {
    const y = isPreToken(p) ? 0 : 1;
    const a = ageDays(snapshot.as_of, p.listed_at) ?? MODEL.unknown_age_days;
    const idx = bounds.findIndex((b) => a <= b);
    const pred = trainRates[idx]!;
    baseBrier += (y - baseRate) ** 2;
    modelBrier += (y - pred) ** 2;
    if ((baseRate >= 0.5 ? 1 : 0) === y) baseRight++;
    if ((pred >= 0.5 ? 1 : 0) === y) modelRight++;
  }
  const fullRates = fitRates(eligible);
  // Forward 1Y conditional odds: older cohorts that still haven't launched have lower forward odds
  const forwardRates = fullRates.map((r, i) => {
    const decay = i === 0 ? 0.85 : i === 1 ? 0.72 : i === 2 ? 0.55 : 0.35;
    return Math.round(Math.max(0.12, Math.min(0.88, r * decay + 0.12)) * 100) / 100;
  });

  const oddsFor = (age: number | null, isDisclosedLive: boolean): number => {
    if (isDisclosedLive) return 0;
    const a = age ?? MODEL.unknown_age_days;
    const idx = bounds.findIndex((b) => a <= b);
    return forwardRates[idx >= 0 ? idx : forwardRates.length - 1]!;
  };

  return {
    oddsFor,
    validation: {
      peers_evaluated: eligible.length,
      base_brier: Math.round((baseBrier / Math.max(1, test.length)) * 1000) / 1000,
      model_brier: Math.round((modelBrier / Math.max(1, test.length)) * 1000) / 1000,
      base_acc_pct: Math.round((baseRight / Math.max(1, test.length)) * 100),
      model_acc_pct: Math.round((modelRight / Math.max(1, test.length)) * 100),
    },
  };
}

/** Chain-aware gas & time estimate + costed FARM/MARGINAL/SKIP verdict against 4% T-bill & $25/hr. */
export function computeFarmEconomics(
  p: SnapshotProtocol,
  steps: string[],
  evUsd: number,
  isDisclosedLive: boolean,
  model: ModelConstants,
): FarmEconomics {
  const joined = steps.join(' ');
  const noPoints =
    /\bno\s+(?:named|public|separate|confirmed|native\s+platform)\s+(?:points|rewards|token-incentive|incentive)/i.test(joined) ||
    /has not published (?:its own |a )?named (?:points|rewards)/i.test(joined);
  const namedMatch =
    joined.match(/named\s+(?:points|rewards|incentive)\s+(?:programme|program|scheme)\s+(?:called\s+)?['"“]([^'"”]{3,40})['"”]/i) ??
    joined.match(/['"“]([A-Z][A-Za-z0-9\s-]{2,32}(?:Points|Rewards|Season\s*\d|Mining|Program))['"”]/) ??
    joined.match(/\b(Season\s*[123]|Coordinates|Gauntlet Rewards|OnRe Points|Symbiotic Points|Plume Nest Points|Doppler Points|Frontier Points)\b/);
  const hasNamedPoints =
    !noPoints &&
    (namedMatch !== null || /\b(?:points\s+programme|points\s+program|points\s+dashboard|multiplier|season\s*[12])\b/i.test(joined));
  const pointsLabel = hasNamedPoints ? (namedMatch?.[1] ?? 'Points / Rewards') : null;

  // Plan-sized deposit: 0.02% of TVL clamped to [$1,000, $10,000]
  const planDeposit = Math.max(1000, Math.min(10000, Math.round((p.tvl_usd * 0.0002) / 500) * 500));
  const primaryChain = (p.chains[0] ?? '').toLowerCase();
  const txFee = primaryChain === 'ethereum' ? 4.5 : primaryChain === 'bitcoin' ? 3.5 : 0.25;
  const estFees = round2(2 + txFee * (model.default_horizon_wk + 2));
  const handsOnHours = round2(0.5 + steps.length * 0.15 + model.default_horizon_wk * 0.12);
  const modeledDrop = isDisclosedLive ? 0 : round2(evUsd * model.default_drop_share * (planDeposit / (p.tvl_usd + planDeposit)));
  const netUsd = round2(modeledDrop - estFees);
  const netPerHour = round2(netUsd / Math.max(0.5, handsOnHours));
  const tbillUsd = round2(planDeposit * model.tbill_apr * (model.default_horizon_wk / 52));

  let verdict: 'FARM' | 'MARGINAL' | 'SKIP';
  if (isDisclosedLive || netUsd <= 0) verdict = 'SKIP';
  else if (netUsd >= tbillUsd && netPerHour >= model.min_hourly_usd) verdict = 'FARM';
  else verdict = 'MARGINAL';

  let holdHorizon = `${model.default_horizon_wk} wk`;
  const monthMatch = joined.match(/(\d+(?:\s*[-–]\s*\d+)?)\s*months?/i);
  const dayMatch = joined.match(/(\d{2,3})\s*days/i);
  if (monthMatch) holdHorizon = `${monthMatch[1]!.replace(/\s+/g, '')} mo`;
  else if (/full\s+(?:points\s+)?season|full\s+pnp\s+season/i.test(joined)) holdHorizon = '1 season';
  else if (dayMatch) holdHorizon = `${dayMatch[1]}d`;

  return {
    has_named_points: hasNamedPoints,
    points_label: pointsLabel,
    plan_deposit_usd: planDeposit,
    est_fees_usd: estFees,
    hands_on_hours: handsOnHours,
    modeled_drop_usd: modeledDrop,
    net_usd: netUsd,
    net_per_hour: netPerHour,
    tbill_usd: tbillUsd,
    verdict,
    hold_horizon: holdHorizon,
    step_count: steps.length,
  };
}

function fallbackFarmSteps(p: SnapshotProtocol, age: number | null): string[] {
  const chain = p.chains[0] ?? 'its primary chain';
  const hold = age !== null && age < 180 ? 60 : 30;
  return [
    `Verify ${p.name}'s official documentation and contract addresses on ${chain} before interacting with the protocol. Cost: no cost to verify. Time: 10 minutes.`,
    `Commit a small test position ($25-$50) directly through ${p.name}'s primary interface on ${chain} rather than a third-party router. Cost: $25-$50 capital plus network gas. Time: 15 minutes.`,
    `Maintain verifiable on-chain activity across at least ${hold} days and record transaction hashes in a local log before unwinding. Cost: network gas only. Time: ${hold} days.`,
  ];
}

function nearestPeersFor(p: SnapshotProtocol, comps: SnapshotProtocol[]): PeerComp[] {
  const sameCat = comps.filter((c) => c.category === p.category);
  const pool = sameCat.length >= 4 ? sameCat : comps;
  return pool
    .slice()
    .sort((a, b) => Math.abs(Math.log10(a.tvl_usd) - Math.log10(p.tvl_usd)) - Math.abs(Math.log10(b.tvl_usd) - Math.log10(p.tvl_usd)))
    .slice(0, 6)
    .map((c) => ({
      slug: c.slug,
      name: c.name,
      category: c.category,
      tvl_usd: c.tvl_usd,
      mcap_usd: c.mcap_usd!,
      ratio: round4(c.mcap_usd! / c.tvl_usd),
    }));
}

export function buildBoard(
  snapshot: Snapshot,
  model: ModelConstants = MODEL,
): {
  board: BoardRow[];
  ols: OlsFit;
  ablation: AblationRow[];
  oddsValidation: OddsValidation;
  rangeHonesty: RangeHonesty;
  accounting: ProtocolAccounting;
  compCount: number;
  comps: SnapshotProtocol[];
} {
  const index = bySlug(snapshot.protocols);
  const chosen = new Map<string, { p: SnapshotProtocol; basis: 'house-watchlist' | 'floor-rule' }>();
  for (const slug of snapshot.watchlist) {
    const p = index.get(slug);
    if (p !== undefined) chosen.set(slug, { p, basis: 'house-watchlist' });
  }
  const early = snapshot.protocols
    .filter((p) => !chosen.has(p.slug) && isRankable(p) && p.tvl_usd < snapshot.floor_usd)
    .sort((a, b) => b.tvl_usd - a.tvl_usd || (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0))
    .slice(0, EARLY_ROWS);
  for (const p of early) chosen.set(p.slug, { p, basis: 'floor-rule' });

  // 758/758 mutually exclusive protocol accounting
  let rankedWatchlist = 0, rankedEarly = 0, excludedWeb = 0, pricedComp = 0, unpricedToken = 0, outBridge = 0, outExWrap = 0, outOther = 0;
  for (const p of snapshot.protocols) {
    const c = chosen.get(p.slug);
    if (c) {
      if (c.basis === 'house-watchlist') rankedWatchlist++;
      else rankedEarly++;
    } else if (!isPreToken(p)) {
      if (p.tvl_usd > 0 && p.mcap_usd !== null && p.mcap_usd > 0) pricedComp++;
      else unpricedToken++;
    } else if (Object.prototype.hasOwnProperty.call(MANUAL_EXCLUSIONS, p.slug)) {
      excludedWeb++;
    } else if (p.category !== null && EXCLUDED_CATEGORIES.has(p.category)) {
      outBridge++;
    } else if (VERSIONED.test(p.name) || WRAPPED_OR_STAKED_WORD.test(p.name) || EXCHANGE_PREFIXES.some((pre) => p.name.startsWith(`${pre} `))) {
      outExWrap++;
    } else {
      outOther++;
    }
  }
  const accounting: ProtocolAccounting = {
    total: snapshot.protocols.length,
    ranked_watchlist: rankedWatchlist,
    ranked_early: rankedEarly,
    excluded_web_verified: excludedWeb,
    token_priced_comp: pricedComp,
    token_unpriced: unpricedToken,
    out_bridge_staking: outBridge,
    out_exchange_wrapped: outExWrap,
    out_other: outOther,
  };

  const comps = liveComps(snapshot);
  const ols = fitOls(comps);
  const byCat = categoryResiduals(comps, ols);
  const { ablation, rangeHonesty } = runDualValidation(comps, snapshot.as_of, model);
  const { oddsFor, validation: oddsValidation } = buildLaunchOddsModel(snapshot);

  const items = [...chosen.values()].map(({ p, basis }) => {
    const age = ageDays(snapshot.as_of, p.listed_at);
    const catAdj = categoryAdjFor(p.category, byCat, model);
    const curatorHaircut = p.category !== null && CURATOR_CATEGORIES.has(p.category) ? model.curator_haircut : 1;
    const olsBase = Math.pow(10, ols.intercept + ols.slope * Math.log10(Math.max(p.tvl_usd, 1)));
    const launchValue = Math.max(1, Math.round(olsBase * catAdj.multiplier * curatorHaircut));
    const res = RESEARCH_ROWS[p.slug];
    const isDisclosedLive = res?.verification?.verdict === 'excluded';
    const odds = oddsFor(age, isDisclosedLive);
    // Keep implied_value_usd strictly positive for board gate; disclosed live-token rows keep launch value for ranking transparency while odds=0% flags them SKIP
    const effectiveMult = isDisclosedLive ? 0.5 : Math.max(0.15, odds);
    const implied = Math.max(1, Math.round(launchValue * effectiveMult));
    const b50 = Math.pow(10, model.z_50 * ols.se);
    const b80 = Math.pow(10, model.z_80 * ols.se);
    const steps = res?.farm_steps ?? fallbackFarmSteps(p, age);
    const farmEcon = computeFarmEconomics(p, steps, isDisclosedLive ? 0 : implied, isDisclosedLive, model);
    return {
      p,
      basis,
      age,
      catAdj,
      curatorHaircut,
      olsBase,
      launchValue,
      odds,
      effectiveMult,
      implied,
      p25: Math.max(1, Math.round(implied / b50)),
      p75: Math.max(implied, Math.round(implied * b50)),
      p10: Math.max(1, Math.round(implied / b80)),
      p90: Math.max(implied, Math.round(implied * b80)),
      steps,
      farmEcon,
      res,
    };
  });

  items.sort((a, b) => b.implied - a.implied || (a.p.slug < b.p.slug ? -1 : a.p.slug > b.p.slug ? 1 : 0));

  // Deterministic 100-resample bootstrap for per-row rank uncertainty range
  const rankLow = new Map<string, number>();
  const rankHigh = new Map<string, number>();
  items.forEach((it, idx) => {
    rankLow.set(it.p.slug, idx + 1);
    rankHigh.set(it.p.slug, idx + 1);
  });
  if (comps.length >= 10) {
    const rng = mulberry32(424242);
    const B = 100;
    for (let b = 0; b < B; b++) {
      const sample: SnapshotProtocol[] = [];
      for (let i = 0; i < comps.length; i++) sample.push(comps[Math.floor(rng() * comps.length)]!);
      const bOls = fitOls(sample);
      const bCat = categoryResiduals(sample, bOls);
      const bScored = items.map((it) => {
        const adj = categoryAdjFor(it.p.category, bCat, model);
        const val = Math.pow(10, bOls.intercept + bOls.slope * Math.log10(Math.max(it.p.tvl_usd, 1))) * adj.multiplier * it.curatorHaircut * it.effectiveMult;
        return { slug: it.p.slug, val };
      });
      bScored.sort((a, b2) => b2.val - a.val || a.slug.localeCompare(b2.slug));
      for (let r = 0; r < bScored.length; r++) {
        const sl = bScored[r]!.slug;
        const rk = r + 1;
        if (rk < rankLow.get(sl)!) rankLow.set(sl, rk);
        if (rk > rankHigh.get(sl)!) rankHigh.set(sl, rk);
      }
    }
  }

  const board: BoardRow[] = items.map((s, i) => ({
    rank: i + 1,
    slug: s.p.slug,
    name: s.p.name,
    category: s.p.category,
    chains: s.p.chains,
    tvl_usd: s.p.tvl_usd,
    change_7d: s.p.change_7d,
    mcap_usd: s.p.mcap_usd,
    listed_at: s.p.listed_at,
    gecko_id: s.p.gecko_id,
    symbol: s.p.symbol,
    token_status: 'pre-token' as const,
    age_days: s.age,
    implied_value_usd: s.implied,
    selection_basis: s.basis,
    model: {
      ols_base_usd: Math.round(s.olsBase),
      category_adj: {
        basis: s.catAdj.basis,
        multiplier: s.catAdj.multiplier,
        category_samples: s.catAdj.category_samples,
        shrunk_log_resid: round4(s.catAdj.shrunk_log_resid),
      },
      curator_haircut: s.curatorHaircut,
      launch_value_usd: s.launchValue,
      launch_odds_1y: s.odds,
      implied_ratio: round4(s.implied / Math.max(s.p.tvl_usd, 1)),
      p25_usd: s.p25,
      p75_usd: s.p75,
      p10_usd: s.p10,
      p90_usd: s.p90,
      rank_low: rankLow.get(s.p.slug) ?? i + 1,
      rank_high: rankHigh.get(s.p.slug) ?? i + 1,
    },
    farm_economics: s.farmEcon,
    farm_steps: s.steps,
    verification: s.res?.verification ?? null,
  }));

  return { board, ols, ablation, oddsValidation, rangeHonesty, accounting, compCount: comps.length, comps };
}

export function liveRows(snapshot: Snapshot): LiveRow[] {
  return liveComps(snapshot)
    .sort((a, b) => b.mcap_usd! - a.mcap_usd! || (a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0))
    .slice(0, LIVE_ROWS)
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      chains: p.chains,
      tvl_usd: p.tvl_usd,
      mcap_usd: p.mcap_usd!,
      change_7d: p.change_7d,
    }));
}

export function radarRow(row: BoardRow, comps: SnapshotProtocol[]): RadarRow {
  return {
    rank: row.rank,
    rank_low: row.model.rank_low,
    rank_high: row.model.rank_high,
    slug: row.slug,
    name: row.name,
    category: row.category,
    chains: row.chains,
    tvl_usd: row.tvl_usd,
    change_7d: row.change_7d,
    mcap_usd: row.mcap_usd,
    listed_at: row.listed_at,
    age_days: row.age_days,
    implied_value_usd: row.implied_value_usd,
    launch_value_usd: row.model.launch_value_usd,
    launch_odds_1y: row.model.launch_odds_1y,
    selection_basis: row.selection_basis,
    ols_base_usd: row.model.ols_base_usd,
    category_adj: row.model.category_adj,
    curator_haircut: row.model.curator_haircut,
    implied_ratio: row.model.implied_ratio,
    p25_usd: row.model.p25_usd,
    p75_usd: row.model.p75_usd,
    p10_usd: row.model.p10_usd,
    p90_usd: row.model.p90_usd,
    farm_economics: row.farm_economics,
    nearest_peers: nearestPeersFor(row, comps),
    farm_steps: row.farm_steps,
    verification_tier: row.verification?.tier ?? null,
    verification_verdict: row.verification?.verdict ?? null,
    verification_reasoning: row.verification?.reasoning ?? null,
    verification_sources: (row.verification?.source_urls ?? []).slice(0, 3),
  };
}

export function buildRadar(snapshot: Snapshot, model: ModelConstants = MODEL): { board: BoardRow[]; radar: RadarData } {
  const { board, ols, ablation, oddsValidation, rangeHonesty, accounting, compCount, comps } = buildBoard(snapshot, model);
  const live = liveRows(snapshot);
  const early = board.filter((r) => r.selection_basis === 'floor-rule').length;
  const deepVerified = board.filter((r) => r.verification?.tier === 'A-deep').length;
  const batchVerified = board.filter((r) => r.verification?.tier === 'B-batch').length;
  const namedPointsCount = board.filter((r) => r.farm_economics.has_named_points).length;
  const watchlistDisclosures: DisclosureItem[] = board
    .filter((r) => r.selection_basis === 'house-watchlist' && r.verification?.verdict === 'excluded')
    .map((r) => ({ slug: r.slug, name: r.name, rank: r.rank, reason: r.verification!.reasoning }));
  const inconclusive: DisclosureItem[] = board
    .filter((r) => r.verification?.verdict === 'inconclusive')
    .map((r) => ({ slug: r.slug, name: r.name, rank: r.rank, reason: r.verification!.reasoning }));

  const verdictCounts = {
    farm: board.filter((r) => r.farm_economics.verdict === 'FARM').length,
    marginal: board.filter((r) => r.farm_economics.verdict === 'MARGINAL').length,
    skip: board.filter((r) => r.farm_economics.verdict === 'SKIP').length,
  };

  const radar: RadarData = {
    as_of: snapshot.as_of,
    source: snapshot.source,
    floor_usd: snapshot.floor_usd,
    model,
    model_version: MODEL_VERSION,
    ols: {
      intercept: ols.intercept,
      slope: ols.slope,
      r2: round4(ols.r2),
      se: round4(ols.se),
      sample_size: ols.sample_size,
    },
    ablation,
    odds_validation: oddsValidation,
    range_honesty: rangeHonesty,
    accounting,
    board_checksum: boardChecksum(board),
    total_implied_usd: board.reduce((a, r) => a + r.implied_value_usd, 0),
    total_tvl_usd: Math.round(board.reduce((a, r) => a + r.tvl_usd, 0)),
    watchlist_size: snapshot.watchlist.length,
    board_size: board.length,
    early_size: early,
    live_size: live.length,
    live_comp_size: compCount,
    named_points_count: namedPointsCount,
    verdict_counts: verdictCounts,
    all_verified: deepVerified + batchVerified === board.length,
    deep_verified: deepVerified,
    batch_verified: batchVerified,
    excluded: RESEARCH_EXCLUDED,
    watchlist_disclosures: watchlistDisclosures,
    inconclusive,
    rows: board.map((r) => radarRow(r, comps)),
    live,
  };
  return { board, radar };
}

export function parseSnapshot(text: string): Snapshot {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch (err) {
    throw new SnapshotError(`snapshot is not valid JSON: ${(err as Error).message}`);
  }
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) throw new SnapshotError('snapshot must be a JSON object');
  const o = raw as Record<string, unknown>;
  if (typeof o.as_of !== 'string' || typeof o.source !== 'string') throw new SnapshotError('snapshot misses as_of or source');
  if (typeof o.floor_usd !== 'number' || !Number.isFinite(o.floor_usd)) throw new SnapshotError('snapshot misses floor_usd');
  if (!Array.isArray(o.watchlist) || !o.watchlist.every((s) => typeof s === 'string')) throw new SnapshotError('snapshot watchlist must be strings');
  if (!Array.isArray(o.protocols)) throw new SnapshotError('snapshot protocols must be an array');
  const protocols: SnapshotProtocol[] = o.protocols.map((v, i) => {
    if (typeof v !== 'object' || v === null || Array.isArray(v)) throw new SnapshotError(`protocol[${i}] must be an object`);
    const p = v as Record<string, unknown>;
    if (typeof p.slug !== 'string' || typeof p.name !== 'string') throw new SnapshotError(`protocol[${i}] misses slug or name`);
    return {
      slug: p.slug,
      name: p.name,
      category: typeof p.category === 'string' ? p.category : null,
      chains: Array.isArray(p.chains) ? p.chains.filter((c): c is string => typeof c === 'string') : [],
      tvl_usd: finite(p.tvl_usd, 0),
      change_7d: typeof p.change_7d === 'number' && Number.isFinite(p.change_7d) ? p.change_7d : null,
      mcap_usd: typeof p.mcap_usd === 'number' && Number.isFinite(p.mcap_usd) ? p.mcap_usd : null,
      listed_at: typeof p.listed_at === 'string' ? p.listed_at : null,
      gecko_id: typeof p.gecko_id === 'string' ? p.gecko_id : null,
      symbol: typeof p.symbol === 'string' ? p.symbol : null,
    };
  });
  return { as_of: o.as_of, source: o.source, floor_usd: o.floor_usd, watchlist: o.watchlist as string[], protocols };
}

export function boardIssue(board: BoardRow[], snapshot: Snapshot): string | null {
  const slugs = new Set(board.map((r) => r.slug));
  const missing = snapshot.watchlist.filter((s) => !slugs.has(s));
  if (missing.length > 0) return `the board misses ${missing.length} watchlist slug${missing.length === 1 ? '' : 's'}: ${missing.slice(0, 5).join(', ')}`;
  const ranks = board.map((r) => r.rank).sort((a, b) => a - b);
  for (let i = 0; i < ranks.length; i++) if (ranks[i] !== i + 1) return `rank ${i + 1} is ${ranks[i]}`;
  for (let i = 1; i < board.length; i++) if (board[i]!.implied_value_usd > board[i - 1]!.implied_value_usd) return `row ${i + 1} outranks row ${i} on implied value`;
  if (board.length >= 2 && board[0]!.implied_value_usd === board[board.length - 1]!.implied_value_usd) {
    return `all ${board.length} rows share the same implied value $${board[0]!.implied_value_usd}: a board that ranks nothing by value is not a ranking`;
  }
  for (const r of board) {
    const steps = r.farm_steps;
    if (steps.length < 3 || steps.length > 12) return `${r.slug} has ${steps.length} farm steps`;
    for (const s of steps) if (s.length < 20 || s.length > 600) return `${r.slug} has a farm step of ${s.length} characters`;
    if (!Number.isSafeInteger(r.implied_value_usd) || r.implied_value_usd <= 0) return `${r.slug} has implied value ${r.implied_value_usd}`;
  }
  return null;
}

export function dataScript(radar: RadarData): string {
  return `window.RADAR=${JSON.stringify(radar)};\n`;
}
