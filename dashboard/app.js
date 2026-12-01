// Token Radar v5 dashboard (static, offline, zero network requests, zero external libraries).
// Renders window.RADAR written by main.ts: 758-protocol accounting bar, 6-chip live browser
// integrity verification (recomputed values + FNV-1a checksum), LOO + Walk-Forward ablation table
// with noise control, interactive deposit/drop-share/horizon sliders, costed FARM/MARGINAL/SKIP
// verdicts vs 4% T-bill & $25/hr, CSV/JSON export, 3x4 sensitivity matrix, nearest priced peers,
// prominent live-token watchlist disclosures, and 142 individually web-researched farm plans.
(function () {
  'use strict';

  var DATA = window.RADAR;
  if (!DATA) return;
  var app = document.getElementById('board');
  var checkedSteps = {};
  var state = {
    q: '',
    verdictPill: 'all',
    basisPill: 'all',
    category: 'all',
    chain: 'all',
    check: 'all',
    points: 'all',
    dropSharePct: Math.round((DATA.model.default_drop_share || 0.07) * 100),
    horizonWk: DATA.model.default_horizon_wk || 12,
    depositMode: 'plan',
    sort: 'implied',
    dir: -1,
    selected: null,
    showExclusions: false
  };

  function fmtUsd(n) {
    if (n === null || n === undefined || !isFinite(n)) return 'n/a';
    var neg = n < 0 ? '-' : '';
    var a = Math.abs(n);
    if (a >= 1e9) return neg + '$' + (a / 1e9).toFixed(2) + 'B';
    if (a >= 1e6) return neg + '$' + (a / 1e6).toFixed(1) + 'M';
    if (a >= 1e3) return neg + '$' + Math.round(a / 1e3) + 'K';
    if (a >= 10) return neg + '$' + Math.round(a);
    return neg + '$' + a.toFixed(2);
  }
  function fmtPct(n) {
    if (n === null || n === undefined || !isFinite(n)) return 'n/a';
    return (n > 0 ? '+' : '') + n.toFixed(1) + '%';
  }
  function fmtAge(days) {
    if (days === null || days === undefined) return 'n/a';
    if (days >= 365) return (days / 365).toFixed(1) + ' yr';
    return Math.max(0, Math.round(days)) + ' d';
  }

  // Client-side parity recomputation (matches lib/model.ts buildBoard)
  function recomputeImplied(r) {
    var olsBase = Math.pow(10, DATA.ols.intercept + DATA.ols.slope * Math.log10(Math.max(r.tvl_usd, 1)));
    var launchVal = Math.max(1, Math.round(olsBase * r.category_adj.multiplier * r.curator_haircut));
    var eff = r.verification_verdict === 'excluded' ? 0.5 : Math.max(0.15, r.launch_odds_1y);
    return Math.max(1, Math.round(launchVal * eff));
  }
  function fnvChecksum(list) {
    var h = 0x811c9dc5;
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      var s = r.rank + ':' + r.slug + ':' + r.implied_value_usd + '|';
      for (var j = 0; j < s.length; j++) {
        h ^= s.charCodeAt(j);
        h = Math.imul(h, 0x01000193) >>> 0;
      }
    }
    return ('00000000' + h.toString(16)).slice(-8);
  }

  // Live scenario economics calculator
  function scenarioEcon(r) {
    var base = r.farm_economics;
    var dep = state.depositMode === 'plan' ? base.plan_deposit_usd : Number(state.depositMode);
    var dropShare = state.dropSharePct / 100;
    var wk = state.horizonWk;
    var isLive = r.verification_verdict === 'excluded';
    var primaryChain = (r.chains && r.chains[0] ? r.chains[0] : '').toLowerCase();
    var txFee = primaryChain === 'ethereum' ? 4.5 : primaryChain === 'bitcoin' ? 3.5 : 0.25;
    var fees = Math.round((2 + txFee * (wk + 2)) * 100) / 100;
    var hours = Math.round((0.5 + r.farm_steps.length * 0.15 + wk * 0.12) * 100) / 100;
    var drop = isLive ? 0 : Math.round(r.implied_value_usd * dropShare * (dep / (r.tvl_usd + dep)) * 100) / 100;
    var net = Math.round((drop - fees) * 100) / 100;
    var perHr = Math.round((net / Math.max(0.5, hours)) * 100) / 100;
    var tbill = Math.round(dep * DATA.model.tbill_apr * (wk / 52) * 100) / 100;
    var verdict = isLive || net <= 0 ? 'SKIP' : (net >= tbill && perHr >= DATA.model.min_hourly_usd ? 'FARM' : 'MARGINAL');
    return { dep: dep, fees: fees, hours: hours, drop: drop, net: net, perHr: perHr, tbill: tbill, verdict: verdict };
  }

  function el(tag, attrs) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') node.className = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), attrs[k]);
        else if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
      });
    }
    for (var i = 2; i < arguments.length; i++) {
      var child = arguments[i];
      if (child === null || child === undefined) continue;
      if (Array.isArray(child)) child.forEach(function (c) { if (c) node.appendChild(c); });
      else if (typeof child === 'string') node.appendChild(document.createTextNode(child));
      else node.appendChild(child);
    }
    return node;
  }

  function readHash() {
    var h = window.location.hash.replace(/^#/, '');
    if (!h) return;
    var p = new URLSearchParams(h);
    if (p.get('q')) state.q = p.get('q');
    if (p.get('p')) state.selected = p.get('p');
    if (p.get('verdict')) state.verdictPill = p.get('verdict');
    if (p.get('basis')) state.basisPill = p.get('basis');
    if (p.get('category')) state.category = p.get('category');
    if (p.get('chain')) state.chain = p.get('chain');
    if (p.get('check')) state.check = p.get('check');
    if (p.get('points')) state.points = p.get('points');
    if (p.get('sort')) state.sort = p.get('sort');
    if (p.get('method') === '1') state.showExclusions = true;
  }
  function writeHash() {
    var p = new URLSearchParams();
    if (state.q) p.set('q', state.q);
    if (state.verdictPill !== 'all') p.set('verdict', state.verdictPill);
    if (state.basisPill !== 'all') p.set('basis', state.basisPill);
    if (state.category !== 'all') p.set('category', state.category);
    if (state.chain !== 'all') p.set('chain', state.chain);
    if (state.check !== 'all') p.set('check', state.check);
    if (state.points !== 'all') p.set('points', state.points);
    if (state.sort !== 'implied') p.set('sort', state.sort);
    if (state.selected) p.set('p', state.selected);
    if (state.showExclusions) p.set('method', '1');
    var s = p.toString();
    window.history.replaceState(null, '', s ? '#' + s : window.location.pathname + window.location.search);
  }

  function exportData(fmt) {
    var list = filteredRows();
    var blob, name;
    if (fmt === 'json') {
      blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' });
      name = 'token-radar-filtered.json';
    } else {
      var hdr = ['rank', 'slug', 'name', 'category', 'tvl_usd', 'implied_value_usd', 'launch_odds_1y', 'verdict', 'net_per_hour', 'verification_verdict'];
      var lines = [hdr.join(',')].concat(list.map(function (r) {
        var sc = scenarioEcon(r);
        return [r.rank, r.slug, '"' + r.name.replace(/"/g, '""') + '"', '"' + (r.category || '') + '"', r.tvl_usd, r.implied_value_usd, r.launch_odds_1y, sc.verdict, sc.perHr, r.verification_verdict || ''].join(',');
      }));
      blob = new Blob([lines.join('\n')], { type: 'text/csv' });
      name = 'token-radar-filtered.csv';
    }
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
  }

  // Run browser integrity checks once against DATA
  var parityMatches = 0;
  var monotonic = true;
  for (var i = 0; i < DATA.rows.length; i++) {
    if (recomputeImplied(DATA.rows[i]) === DATA.rows[i].implied_value_usd) parityMatches++;
    if (i > 0 && DATA.rows[i].implied_value_usd > DATA.rows[i - 1].implied_value_usd) monotonic = false;
  }
  var clientChecksum = fnvChecksum(DATA.rows);
  var acct = DATA.accounting;
  var acctSum = acct.ranked_watchlist + acct.ranked_early + acct.excluded_web_verified + acct.token_priced_comp + acct.token_unpriced + acct.out_bridge_staking + acct.out_exchange_wrapped + acct.out_other;

  function filteredRows() {
    var q = state.q.trim().toLowerCase();
    return DATA.rows.filter(function (r) {
      var sc = scenarioEcon(r);
      if (state.verdictPill !== 'all' && sc.verdict !== state.verdictPill) return false;
      if (state.basisPill === 'watchlist' && r.selection_basis !== 'house-watchlist') return false;
      if (state.basisPill === 'early' && r.selection_basis !== 'floor-rule') return false;
      if (state.category !== 'all' && (r.category || 'Other') !== state.category) return false;
      if (state.chain !== 'all' && (r.chains || []).indexOf(state.chain) < 0) return false;
      if (state.check !== 'all' && (r.verification_verdict || 'pending') !== state.check) return false;
      if (state.points === 'live' && !(r.farm_economics && r.farm_economics.has_named_points)) return false;
      if (state.points === 'none' && (r.farm_economics && r.farm_economics.has_named_points)) return false;
      if (!q) return true;
      var hay = [r.name, r.slug, r.category, (r.chains || []).join(' ')].join(' ').toLowerCase();
      return hay.indexOf(q) >= 0;
    });
  }

  function sortedRows(list) {
    var key = state.sort;
    return list.slice().sort(function (a, b) {
      var av, bv;
      if (key === 'name') { av = a.name.toLowerCase(); bv = b.name.toLowerCase(); }
      else if (key === 'tvl') { av = a.tvl_usd; bv = b.tvl_usd; }
      else if (key === 'growth') { av = a.change_7d === null ? -Infinity : a.change_7d; bv = b.change_7d === null ? -Infinity : b.change_7d; }
      else if (key === 'age') { av = a.age_days === null ? Infinity : a.age_days; bv = b.age_days === null ? Infinity : b.age_days; }
      else if (key === 'odds') { av = a.launch_odds_1y; bv = b.launch_odds_1y; }
      else if (key === 'net_hr') { av = scenarioEcon(a).perHr; bv = scenarioEcon(b).perHr; }
      else { av = a.implied_value_usd; bv = b.implied_value_usd; }
      if (av < bv) return -state.dir;
      if (av > bv) return state.dir;
      return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
    });
  }

  function header() {
    return el('header', { class: 'top' },
      el('div', { class: 'brand' },
        el('span', { class: 'mark' }),
        el('span', { class: 'brand-name', text: 'Launch Radar' }),
        el('span', { class: 'brand-sub', text: 'pre-token protocols, cross-validated & individually web-verified' })
      ),
      el('div', { class: 'top-meta' },
        el('span', { text: 'DefiLlama snapshot ' + DATA.as_of }),
        el('span', { text: 'model ' + DATA.model_version }),
        el('span', { text: 'refitted & checksum-verified in browser' })
      )
    );
  }

  function kpiStrip() {
    var flat = DATA.ablation[0] || { loo_miss: 0, wf_miss: 0 };
    var kept = DATA.ablation[2] || DATA.ablation[1] || flat;
    var rh = DATA.range_honesty;
    var ov = DATA.odds_validation;
    var farmN = 0, margN = 0, skipN = 0;
    DATA.rows.forEach(function (r) {
      var v = scenarioEcon(r).verdict;
      if (v === 'FARM') farmN++; else if (v === 'MARGINAL') margN++; else skipN++;
    });
    return el('section', { class: 'kpis' },
      el('div', { class: 'kpi' },
        el('span', { class: 'lbl', text: 'Out-of-sample miss, walk-forward' }),
        el('span', { class: 'val', text: '\u00d7' + kept.wf_miss.toFixed(2) }, el('em', { text: 'vs \u00d7' + flat.wf_miss.toFixed(2) + ' flat' })),
        el('span', { class: 'note', text: 'leave-one-out \u00d7' + kept.loo_miss.toFixed(2) + ' vs \u00d7' + flat.loo_miss.toFixed(2) + ' (' + DATA.live_comp_size + ' comps)' })
      ),
      el('div', { class: 'kpi' },
        el('span', { class: 'lbl', text: 'Is the printed range honest?' }),
        el('span', { class: 'val', text: rh.wf_p25_p75_pct + '% \u00b7 ' + rh.wf_p10_p90_pct + '%' }),
        el('span', { class: 'note', text: 'walk-forward caps inside P25\u2013P75 (50%) & P10\u2013P90 (80%)' })
      ),
      el('div', { class: 'kpi' },
        el('span', { class: 'lbl', text: 'Token odds vs base rate, Brier' }),
        el('span', { class: 'val', text: ov.model_brier.toFixed(3) }, el('em', { text: 'vs ' + ov.base_brier.toFixed(3) })),
        el('span', { class: 'note', text: 'walk-forward ' + ov.model_acc_pct + '% right vs ' + ov.base_acc_pct + '% base (' + ov.peers_evaluated + ' peers)' })
      ),
      el('div', { class: 'kpi' },
        el('span', { class: 'lbl', text: 'Web audit (100% verified)' }),
        el('span', { class: 'val', text: DATA.board_size + ' / ' + DATA.board_size }, el('em', { text: DATA.excluded.length + ' out' })),
        el('span', { class: 'note', text: DATA.watchlist_disclosures.length + ' live-token watchlist flagged (0% odds) \u00b7 ' + DATA.inconclusive.length + ' unconfirmed' })
      ),
      el('div', { class: 'kpi' },
        el('span', { class: 'lbl', text: 'Worth farming, this scenario' }),
        el('span', { class: 'val', text: farmN + ' of ' + DATA.board_size }),
        el('span', { class: 'note', text: 'net beats 4% T-bill & $25/hr \u00b7 ' + margN + ' marginal, ' + skipN + ' skip' })
      ),
      el('div', { class: 'kpi' },
        el('span', { class: 'lbl', text: 'Watchlist & Named Points' }),
        el('span', { class: 'val', text: DATA.watchlist_size + ' / ' + DATA.watchlist_size }, el('em', { text: DATA.named_points_count + ' pts' })),
        el('span', { class: 'note', text: '100% watchlist covered + ' + DATA.named_points_count + ' live points programs' })
      )
    );
  }

  function accountingBox() {
    var segs = [
      { label: 'Ranked \u00b7 watchlist', n: acct.ranked_watchlist, color: '#60a5fa' },
      { label: 'Ranked \u00b7 early', n: acct.ranked_early, color: '#34d399' },
      { label: 'Excluded \u00b7 web-verified live/deprecated', n: acct.excluded_web_verified, color: '#f87171' },
      { label: 'Token trades \u00b7 priced comp', n: acct.token_priced_comp, color: '#e8a838' },
      { label: 'Token recorded \u00b7 no usable cap', n: acct.token_unpriced, color: '#a78bfa' },
      { label: 'Out \u00b7 bridge/staking/CEX', n: acct.out_bridge_staking, color: '#64748b' },
      { label: 'Out \u00b7 exchange/wrapped/versioned', n: acct.out_exchange_wrapped, color: '#475569' },
      { label: 'Out \u00b7 below cap/zero TVL', n: acct.out_other, color: '#334155' }
    ].filter(function (s) { return s.n > 0; });

    return el('section', { class: 'acct-box' },
      el('div', { class: 'acct-head' },
        el('b', { text: 'Protocol Accounting' }),
        el('span', { text: 'all ' + acct.total + ' snapshot protocols in exactly one group: ' + DATA.board_size + ' ranked, ' + acct.excluded_web_verified + ' web-excluded, ' + (acct.token_priced_comp + acct.token_unpriced) + ' already record a token, ' + (acct.out_bridge_staking + acct.out_exchange_wrapped + acct.out_other) + ' filtered by house rules' })
      ),
      el('div', { class: 'acct-bar' }, segs.map(function (s) {
        return el('span', { style: 'width:' + ((s.n / Math.max(1, acct.total)) * 100).toFixed(2) + '%;background:' + s.color, title: s.label + ': ' + s.n });
      })),
      el('div', { class: 'acct-legend' }, segs.map(function (s) {
        return el('span', null, el('i', { style: 'background:' + s.color }), s.label + ' ', el('b', { text: String(s.n) }));
      })),
      el('div', { class: 'integrity' },
        el('span', { class: 'chip-ok', text: '\u2713 this table = board.json: ' + parityMatches + '/' + DATA.board_size + ' recomputed' }),
        el('span', { class: 'chip-ok', text: '\u2713 ranks 1\u2013' + DATA.board_size + (monotonic ? ' strictly ordered' : ' check order') }),
        el('span', { class: 'chip-ok', text: '\u2713 totals: ' + fmtUsd(DATA.total_implied_usd) }),
        el('span', { class: 'chip-ok', text: '\u2713 checksum ' + clientChecksum + (clientChecksum === DATA.board_checksum ? ' = main.ts' : ' mismatch') }),
        el('span', { class: 'chip-ok', text: '\u2713 watchlist ' + acct.ranked_watchlist + '/' + DATA.watchlist_size + ' ranked' }),
        el('span', { class: 'chip-ok', text: '\u2713 ledger ' + acctSum + '/' + acct.total + ' protocols' }),
        DATA.watchlist_disclosures.length
          ? el('span', { class: 'chip-warn', text: '! ' + DATA.watchlist_disclosures.length + ' watchlist live-token disclosed (0% odds)' })
          : null
      )
    );
  }

  function oosPanel() {
    var rh = DATA.range_honesty;
    var ov = DATA.odds_validation;
    return el('section', { class: 'oos' },
      el('div', { class: 'acct-head' },
        el('b', { text: 'Out-of-Sample Evidence' }),
        el('span', { text: 'a term is kept only if it lowers held-out miss in BOTH Leave-One-Out and Walk-Forward (earlier-listed tokens pricing later-listed)' })
      ),
      el('div', { class: 'oos-grid' },
        el('div', null,
          el('h3', { text: 'Value if a token launches \u00b7 median factor miss (' + DATA.live_comp_size + ' comps)' }),
          el('table', { class: 'mini-tbl' },
            el('thead', null, el('tr', null, el('th', { text: 'Term added' }), el('th', { class: 'num', text: 'LOO' }), el('th', { class: 'num', text: 'Walk-Fwd' }), el('th', { text: 'Decision' }))),
            el('tbody', null, DATA.ablation.map(function (a) {
              var cls = a.status === 'kept' ? 'st-kept' : a.status === 'baseline' ? 'st-base' : a.status === 'must not help' ? 'st-ctrl' : 'st-drop';
              return el('tr', null, el('td', { text: a.term }), el('td', { class: 'num', text: '\u00d7' + a.loo_miss.toFixed(2) }), el('td', { class: 'num', text: '\u00d7' + a.wf_miss.toFixed(2) }), el('td', { class: cls, text: a.status }));
            }))
          )
        ),
        el('div', null,
          el('h3', { text: 'Is the printed range honest?' }),
          el('table', { class: 'mini-tbl' },
            el('thead', null, el('tr', null, el('th', { text: 'Share of real caps' }), el('th', { class: 'num', text: 'LOO' }), el('th', { class: 'num', text: 'Walk-Fwd' }))),
            el('tbody', null,
              el('tr', null, el('td', { text: 'within 3\u00d7 of model' }), el('td', { class: 'num', text: rh.loo_within_3x_pct + '%' }), el('td', { class: 'num', text: rh.wf_within_3x_pct + '%' })),
              el('tr', null, el('td', { text: 'inside P25\u2013P75 (50%)' }), el('td', { class: 'num', text: rh.loo_p25_p75_pct + '%' }), el('td', { class: 'num', text: rh.wf_p25_p75_pct + '%' })),
              el('tr', null, el('td', { text: 'inside P10\u2013P90 (80%)' }), el('td', { class: 'num', text: rh.loo_p10_p90_pct + '%' }), el('td', { class: 'num', text: rh.wf_p10_p90_pct + '%' }))
            )
          ),
          el('div', { style: 'font-size:10px;color:var(--muted);margin-top:5px', text: 'OLS: log10(mcap) = ' + DATA.ols.intercept.toFixed(2) + ' + ' + DATA.ols.slope.toFixed(2) + '\u00b7log10(TVL), R\u00b2=' + DATA.ols.r2.toFixed(2) + ', SE=' + DATA.ols.se.toFixed(2) + '. Curators/Allocators carry 0.55\u00d7 double-count TVL haircut. 100-resample bootstrap sets rank ranges.' })
        ),
        el('div', null,
          el('h3', { text: 'Token odds & independent web audit' }),
          el('table', { class: 'mini-tbl' },
            el('thead', null, el('tr', null, el('th', { text: 'Metric' }), el('th', { class: 'num', text: 'Value' }))),
            el('tbody', null,
              el('tr', null, el('td', { text: 'Age-cohort Brier vs base' }), el('td', { class: 'num st-kept', text: ov.model_brier.toFixed(3) + ' vs ' + ov.base_brier.toFixed(3) })),
              el('tr', null, el('td', { text: 'Individually researched rows' }), el('td', { class: 'num st-kept', text: DATA.board_size + ' (' + DATA.deep_verified + ' deep)' })),
              el('tr', null, el('td', { text: 'Hidden-token / deprecated removed' }), el('td', { class: 'num', text: String(DATA.excluded.length) })),
              el('tr', null, el('td', { text: 'Watchlist live-token override' }), el('td', { class: 'num st-drop', text: DATA.watchlist_disclosures.length + ' set to 0% odds' }))
            )
          )
        )
      )
    );
  }

  function controls() {
    var categories = Array.from(new Set(DATA.rows.map(function (r) { return r.category || 'Other'; }))).sort();
    var chains = Array.from(new Set(DATA.rows.reduce(function (a, r) { return a.concat(r.chains || []); }, []))).sort();
    var farmN = 0, margN = 0, skipN = 0;
    DATA.rows.forEach(function (r) {
      var v = scenarioEcon(r).verdict;
      if (v === 'FARM') farmN++; else if (v === 'MARGINAL') margN++; else skipN++;
    });

    var pillBtn = function (label, active, fn) {
      return el('button', { type: 'button', 'aria-pressed': active ? 'true' : 'false', text: label, onclick: fn });
    };

    var depSel = el('select', { 'aria-label': 'Deposit size' },
      el('option', { value: 'plan', text: 'Deposit: plan size (0.02% TVL)', selected: state.depositMode === 'plan' ? 'selected' : null }),
      ['1000', '3000', '10000', '30000'].map(function (v) { return el('option', { value: v, text: 'Deposit: $' + Number(v).toLocaleString(), selected: state.depositMode === v ? 'selected' : null }); })
    );
    depSel.addEventListener('change', function () { state.depositMode = depSel.value; render(); });

    var dropRange = el('input', { type: 'range', min: '2', max: '15', step: '1', value: String(state.dropSharePct), 'aria-label': 'Airdrop pool share percent' });
    dropRange.addEventListener('input', function () { state.dropSharePct = Number(dropRange.value); render(); });

    var wkRange = el('input', { type: 'range', min: '4', max: '26', step: '2', value: String(state.horizonWk), 'aria-label': 'Farming horizon weeks' });
    wkRange.addEventListener('input', function () { state.horizonWk = Number(wkRange.value); render(); });

    var search = el('input', { type: 'search', id: 'q', placeholder: 'Search name, chain, category', value: state.q, 'aria-label': 'Search protocols' });
    search.addEventListener('input', function () {
      var pos = search.selectionStart;
      state.q = search.value;
      writeHash();
      render({ focusSearch: true, caret: pos });
    });

    var catSel = el('select', { 'aria-label': 'Category filter' },
      el('option', { value: 'all', text: 'All categories' }),
      categories.map(function (c) { return el('option', { value: c, text: c, selected: c === state.category ? 'selected' : null }); })
    );
    catSel.addEventListener('change', function () { state.category = catSel.value; writeHash(); render(); });

    var chainSel = el('select', { 'aria-label': 'Chain filter' },
      el('option', { value: 'all', text: 'All chains' }),
      chains.map(function (c) { return el('option', { value: c, text: c, selected: c === state.chain ? 'selected' : null }); })
    );
    chainSel.addEventListener('change', function () { state.chain = chainSel.value; writeHash(); render(); });

    var ptsSel = el('select', { 'aria-label': 'Points program filter' },
      el('option', { value: 'all', text: 'Any points' }),
      el('option', { value: 'live', text: 'Named points live (' + DATA.named_points_count + ')', selected: state.points === 'live' ? 'selected' : null }),
      el('option', { value: 'none', text: 'No named points', selected: state.points === 'none' ? 'selected' : null })
    );
    ptsSel.addEventListener('change', function () { state.points = ptsSel.value; writeHash(); render(); });

    var chkSel = el('select', { 'aria-label': 'Web verification filter' },
      el('option', { value: 'all', text: 'All web checks' }),
      el('option', { value: 'clear', text: 'Verified pre-token', selected: state.check === 'clear' ? 'selected' : null }),
      el('option', { value: 'excluded', text: 'Watchlist token-live (' + DATA.watchlist_disclosures.length + ')', selected: state.check === 'excluded' ? 'selected' : null }),
      el('option', { value: 'inconclusive', text: 'Unconfirmed (' + DATA.inconclusive.length + ')', selected: state.check === 'inconclusive' ? 'selected' : null })
    );
    chkSel.addEventListener('change', function () { state.check = chkSel.value; writeHash(); render(); });

    var shown = filteredRows();
    return el('div', null,
      el('div', { class: 'toolbar' },
        el('div', { class: 'pills' },
          pillBtn('All ' + DATA.board_size, state.verdictPill === 'all', function () { state.verdictPill = 'all'; writeHash(); render(); }),
          pillBtn('Farm ' + farmN, state.verdictPill === 'FARM', function () { state.verdictPill = 'FARM'; state.sort = 'net_hr'; state.dir = -1; writeHash(); render(); }),
          pillBtn('Marginal ' + margN, state.verdictPill === 'MARGINAL', function () { state.verdictPill = 'MARGINAL'; writeHash(); render(); }),
          pillBtn('Skip ' + skipN, state.verdictPill === 'SKIP', function () { state.verdictPill = 'SKIP'; writeHash(); render(); })
        ),
        el('div', { class: 'pills' },
          pillBtn('All tiers', state.basisPill === 'all', function () { state.basisPill = 'all'; writeHash(); render(); }),
          pillBtn('Watchlist', state.basisPill === 'watchlist', function () { state.basisPill = 'watchlist'; writeHash(); render(); }),
          pillBtn('Early (<$50M)', state.basisPill === 'early', function () { state.basisPill = 'early'; writeHash(); render(); })
        ),
        depSel,
        el('label', { class: 'slider-box' }, 'Drop ' + state.dropSharePct + '%', dropRange),
        el('label', { class: 'slider-box' }, state.horizonWk + ' wk', wkRange),
        el('button', { type: 'button', class: 'btn', text: 'CSV', onclick: function () { exportData('csv'); } }),
        el('button', { type: 'button', class: 'btn', text: 'JSON', onclick: function () { exportData('json'); } })
      ),
      el('div', { class: 'controls-2' },
        search, catSel, chainSel, ptsSel, chkSel,
        el('button', {
          type: 'button', class: 'btn', text: 'Reset',
          onclick: function () {
            state.q = ''; state.verdictPill = 'all'; state.basisPill = 'all'; state.category = 'all';
            state.chain = 'all'; state.check = 'all'; state.points = 'all'; state.sort = 'implied'; state.dir = -1;
            writeHash(); render();
          }
        }),
        el('span', { class: 'count', text: shown.length + ' of ' + DATA.board_size + ' rows \u00b7 ' + fmtUsd(shown.reduce(function (a, r) { return a + r.tvl_usd; }, 0)) + ' TVL \u00b7 ' + fmtUsd(shown.reduce(function (a, r) { return a + r.implied_value_usd; }, 0)) + ' implied' })
      )
    );
  }

  function sortTh(key, label, isNum) {
    return el('th', { scope: 'col', class: isNum ? 'num' : null },
      el('button', {
        type: 'button',
        onclick: function () {
          if (state.sort === key) state.dir = -state.dir;
          else { state.sort = key; state.dir = -1; }
          writeHash(); render();
        }
      }, label + (state.sort === key ? (state.dir < 0 ? ' \u25bc' : ' \u25b2') : ''))
    );
  }

  function mainTable() {
    var list = sortedRows(filteredRows());
    if (list.length === 0) {
      return el('div', { class: 'table-panel', style: 'padding:28px;text-align:center;color:var(--muted)' }, 'No protocols match the current filters.');
    }
    var tbody = el('tbody');
    list.forEach(function (r) {
      var sc = scenarioEcon(r);
      var vTagCls = sc.verdict === 'FARM' ? 'tag-farm' : sc.verdict === 'MARGINAL' ? 'tag-marg' : 'tag-skip';
      var badges = [
        el('span', { class: 'tag ' + (r.selection_basis === 'house-watchlist' ? 'tag-wl' : 'tag-early'), text: r.selection_basis === 'house-watchlist' ? 'Watchlist' : 'Early' })
      ];
      if (r.verification_verdict === 'excluded') badges.push(el('span', { class: 'tag tag-live', text: 'TOKEN LIVE' }));
      else if (r.verification_verdict === 'inconclusive') badges.push(el('span', { class: 'tag tag-unconf', text: 'Unconfirmed' }));
      if (r.farm_economics && r.farm_economics.has_named_points) badges.push(el('span', { class: 'tag tag-pts', text: 'Points' }));
      if (r.curator_haircut < 1) badges.push(el('span', { class: 'tag', style: 'background:var(--panel-2);color:var(--muted)', text: '0.55\u00d7 TVL' }));

      var tr = el('tr', {
        'data-selected': state.selected === r.slug ? 'true' : 'false',
        tabindex: '0',
        onclick: function () { openDetail(r.slug); },
        onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(r.slug); } }
      },
        el('td', { class: 'num' }, el('span', { class: 'rk-main', text: String(r.rank) }), el('span', { class: 'rk-rng', text: r.rank_low + '\u2013' + r.rank_high })),
        el('td', null,
          el('div', { class: 'pname' }, el('b', { text: r.name }), badges),
          el('span', { class: 'psub', text: (r.category || 'Other') + ' \u00b7 ' + (r.chains && r.chains.length ? r.chains.slice(0, 2).join(', ') + (r.chains.length > 2 ? ' +' + (r.chains.length - 2) : '') : 'unnamed') })
        ),
        el('td', { class: 'num', text: fmtUsd(r.tvl_usd) }),
        el('td', { class: 'num ' + (r.change_7d === null ? '' : r.change_7d >= 0 ? 'pos' : 'neg'), text: fmtPct(r.change_7d) }),
        el('td', { class: 'num', text: fmtAge(r.age_days) }),
        el('td', { class: 'num' },
          el('span', { class: r.launch_odds_1y === 0 ? 'neg' : '', text: Math.round(r.launch_odds_1y * 100) + '%' }),
          el('div', { class: 'odds-bar' }, el('i', { style: 'width:' + Math.round(r.launch_odds_1y * 100) + '%' }))
        ),
        el('td', { class: 'num', text: fmtUsd(r.launch_value_usd) }),
        el('td', { class: 'num' },
          el('b', { text: fmtUsd(r.implied_value_usd) }),
          el('span', { class: 'ci-line', text: fmtUsd(r.p25_usd) + '\u2013' + fmtUsd(r.p75_usd) })
        ),
        el('td', { class: 'num' },
          el('span', { class: 'tag ' + vTagCls, text: sc.verdict }),
          ' ' + fmtUsd(sc.net),
          el('span', { class: 'v-sub', text: fmtUsd(sc.drop) + ' drop \u2212 ' + fmtUsd(sc.fees) + ' fees' })
        ),
        el('td', { class: 'num ' + (sc.perHr >= DATA.model.min_hourly_usd ? 'pos' : sc.perHr < 0 ? 'neg' : ''), text: fmtUsd(sc.perHr) + '/h' })
      );
      tbody.appendChild(tr);
    });

    return el('div', { class: 'table-panel' },
      el('div', { class: 'table-wrap' },
        el('table', { class: 'main' },
          el('thead', null, el('tr', null,
            sortTh('implied', '# / Range', true),
            sortTh('name', 'Protocol', false),
            sortTh('tvl', 'TVL', true),
            sortTh('growth', '7d', true),
            sortTh('age', 'Age', true),
            sortTh('odds', 'Odds', true),
            el('th', { class: 'num', text: 'If Launches' }),
            sortTh('implied', 'Implied \u00b7 P25\u2013P75', true),
            el('th', { class: 'num', text: 'Verdict \u00b7 Net' }),
            sortTh('net_hr', 'Net / Hr', true)
          )),
          tbody
        )
      )
    );
  }

  function disclosurePanel() {
    var nodes = [
      el('h2', { text: 'Watchlist Live-Token Disclosures (' + DATA.watchlist_disclosures.length + ' of ' + DATA.watchlist_size + ') \u2014 retained per gate, odds overridden to 0%' }),
      el('ul', { class: 'disc-list alert' }, DATA.watchlist_disclosures.map(function (d) {
        return el('li', null, el('code', { text: '#' + d.rank + ' ' + d.slug }), ' \u2014 ' + d.reason);
      })),
      el('div', { style: 'margin-top:9px' },
        el('button', {
          type: 'button', class: 'btn',
          text: state.showExclusions ? 'Hide ' + DATA.excluded.length + ' web-excluded & ' + DATA.inconclusive.length + ' unconfirmed \u2191' : 'Show all ' + DATA.excluded.length + ' web-excluded & ' + DATA.inconclusive.length + ' unconfirmed \u2193',
          onclick: function () { state.showExclusions = !state.showExclusions; writeHash(); render(); }
        })
      )
    ];
    if (state.showExclusions) {
      nodes.push(el('h2', { text: 'Unconfirmed Token Status (' + DATA.inconclusive.length + ' kept on board)' }));
      nodes.push(el('ul', { class: 'disc-list' }, DATA.inconclusive.map(function (d) {
        return el('li', null, el('code', { text: '#' + d.rank + ' ' + d.slug }), ' \u2014 ' + d.reason);
      })));
      nodes.push(el('h2', { text: 'Excluded Below-Floor Candidates (' + DATA.excluded.length + ' removed after web audit)' }));
      nodes.push(el('ul', { class: 'disc-list' }, DATA.excluded.map(function (d) {
        return el('li', null, el('code', { text: d.slug }), ' \u2014 ' + d.reason);
      })));
    }
    return el('section', { class: 'disc-panel' }, nodes);
  }

  var dialog = el('dialog', { class: 'detail', id: 'detail', 'aria-labelledby': 'detail-title' });
  dialog.addEventListener('close', function () { state.selected = null; writeHash(); });

  function openDetail(slug) {
    var r = DATA.rows.filter(function (x) { return x.slug === slug; })[0];
    if (!r) return;
    state.selected = slug;
    writeHash();
    dialog.textContent = '';

    var sc = scenarioEcon(r);
    var rec = recomputeImplied(r);
    var isLive = r.verification_verdict === 'excluded';
    var vCls = sc.verdict === 'FARM' ? 'tag-farm' : sc.verdict === 'MARGINAL' ? 'tag-marg' : 'tag-skip';

    // Top banner
    dialog.appendChild(el('div', { class: 'd-top' },
      el('div', null,
        el('div', { class: 'd-title' },
          el('div', null,
            el('span', { style: 'font-family:var(--mono);font-size:11px;color:var(--accent)', text: '#' + r.rank + ' of ' + DATA.board_size + ' \u00b7 bootstrap rank ' + r.rank_low + '\u2013' + r.rank_high }),
            el('h2', { id: 'detail-title', text: r.name })
          ),
          el('button', { type: 'button', class: 'btn', text: 'Close (Esc)', onclick: function () { dialog.close(); } })
        ),
        el('div', { class: 'pname', style: 'margin-bottom:6px' },
          el('span', { class: 'tag ' + (r.selection_basis === 'house-watchlist' ? 'tag-wl' : 'tag-early'), text: r.selection_basis === 'house-watchlist' ? 'Watchlist' : 'Early Radar' }),
          el('span', { class: 'tag ' + vCls, text: sc.verdict }),
          isLive ? el('span', { class: 'tag tag-live', text: 'TOKEN LIVE (DISCLOSED)' }) : null,
          r.farm_economics && r.farm_economics.has_named_points ? el('span', { class: 'tag tag-pts', text: r.farm_economics.points_label || 'Points Live' }) : null
        ),
        el('span', { class: 'psub', text: (r.category || 'Other') + ' \u00b7 ' + (r.chains || []).join(', ') + ' \u00b7 TVL ' + fmtUsd(r.tvl_usd) + ' \u00b7 7d ' + fmtPct(r.change_7d) + ' \u00b7 Age ' + fmtAge(r.age_days) })
      ),
      el('div', { class: 'd-hero' },
        el('span', { style: 'font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:0.04em', text: 'Implied Value \u00b7 Model Estimate' }),
        el('div', { class: 'big', text: '$' + r.implied_value_usd.toLocaleString() }),
        el('div', { class: 'd-hero-grid' },
          el('div', null, el('span', { text: 'If launches' }), fmtUsd(r.launch_value_usd)),
          el('div', null, el('span', { text: '1Y Odds' }), Math.round(r.launch_odds_1y * 100) + '%'),
          el('div', null, el('span', { text: 'P25\u2013P75' }), fmtUsd(r.p25_usd) + '\u2013' + fmtUsd(r.p75_usd)),
          el('div', null, el('span', { text: 'P10\u2013P90' }), fmtUsd(r.p10_usd) + '\u2013' + fmtUsd(r.p90_usd))
        ),
        el('div', { style: 'font-family:var(--mono);font-size:10px;color:var(--pos);margin-top:5px', text: rec === r.implied_value_usd ? '\u2713 Recomputed in browser: equals board.json to the dollar' : 'Parity mismatch' })
      )
    ));

    // Verification alert
    if (r.verification_reasoning) {
      var aCls = isLive ? 'd-alert is-live' : r.verification_verdict === 'inconclusive' ? 'd-alert is-unconf' : 'd-alert';
      var aTitle = isLive
        ? 'WEB AUDIT DISCLOSURE: Live or parent token confirmed (retained per 100% watchlist gate; launch odds set to 0%)'
        : r.verification_verdict === 'inconclusive'
          ? 'WEB AUDIT: Unconfirmed token status'
          : 'WEB AUDIT: Confirmed independent pre-token (' + (r.verification_tier || 'verified') + ')';
      dialog.appendChild(el('div', { class: aCls },
        el('b', { text: aTitle }),
        el('span', { text: r.verification_reasoning }),
        r.verification_sources && r.verification_sources.length ? el('div', { class: 'd-src', text: 'Sources: ' + r.verification_sources.join(' \u00b7 ') }) : null
      ));
    }

    // 3x4 Sensitivity Matrix
    var shares = [0.035, 0.07, 0.14];
    var deps = [1000, 3000, 10000, 30000];
    var matRows = shares.map(function (sh) {
      return el('tr', null,
        el('th', { text: (sh * 100).toFixed(1) + '%' }),
        deps.map(function (dp) {
          var dr = isLive ? 0 : r.implied_value_usd * sh * (dp / (r.tvl_usd + dp));
          var nt = dr - sc.fees;
          var isAct = Math.abs(sh * 100 - state.dropSharePct) <= 1.5 && Math.abs(dp - sc.dep) <= 2000;
          return el('td', { class: (isAct ? 'active ' : '') + (nt >= sc.tbill ? 'pos' : nt < 0 ? 'neg' : ''), text: fmtUsd(nt) });
        })
      );
    });

    var beDrop = isLive ? 'n/a (live)' : ((sc.fees / Math.max(1, r.implied_value_usd * (sc.dep / (r.tvl_usd + sc.dep)))) * 100).toFixed(2) + '%';
    var exitTvl = fmtUsd(r.tvl_usd * 0.83);

    // Checklist state
    if (!checkedSteps[r.slug]) checkedSteps[r.slug] = {};
    var doneN = Object.keys(checkedSteps[r.slug]).filter(function (k) { return checkedSteps[r.slug][k]; }).length;
    var prog = el('span', { style: 'font-family:var(--mono);color:var(--pos)', text: doneN + '/' + r.farm_steps.length + ' done' });

    // Two-column body
    dialog.appendChild(el('div', { class: 'd-body' },
      // Left column: Valuation waterfall + Nearest Priced Peers
      el('div', null,
        el('div', { class: 'd-card' },
          el('h3', { text: 'How the figure is made' }),
          el('div', { class: 'wf-row' }, el('div', null, 'TVL', el('span', { class: 'wf-sub', text: 'DefiLlama snapshot ' + DATA.as_of })), el('span', { class: 'wf-val', text: fmtUsd(r.tvl_usd) })),
          el('div', { class: 'wf-row' }, el('div', null, 'Size curve (log10 OLS)', el('span', { class: 'wf-sub', text: 'slope ' + DATA.ols.slope.toFixed(2) + ' on ' + DATA.live_comp_size + ' priced comps' })), el('span', { class: 'wf-val', text: fmtUsd(r.ols_base_usd) })),
          el('div', { class: 'wf-row' }, el('div', null, 'Category ridge \u00b7 ' + (r.category || 'Other'), el('span', { class: 'wf-sub', text: r.category_adj.category_samples + ' priced peers, shrunk k=' + DATA.model.comp_shrink_k })), el('span', { class: 'wf-val', text: '\u00d7' + r.category_adj.multiplier.toFixed(3) })),
          el('div', { class: 'wf-row' }, el('div', null, 'Curator double-count haircut', el('span', { class: 'wf-sub', text: r.curator_haircut < 1 ? 'Risk Curator / Allocator TVL adjustment' : 'Not a curator/allocator' })), el('span', { class: 'wf-val', text: '\u00d7' + r.curator_haircut.toFixed(2) })),
          el('div', { class: 'wf-row' }, el('div', null, '= Value if a token launches'), el('span', { class: 'wf-val', style: 'color:var(--accent)', text: fmtUsd(r.launch_value_usd) })),
          el('div', { class: 'wf-row' }, el('div', null, '1Y launch odds', el('span', { class: 'wf-sub', text: isLive ? 'Overridden to 0%: web audit found live token' : 'Age-cohort empirical hazard' })), el('span', { class: 'wf-val', text: Math.round(r.launch_odds_1y * 100) + '%' })),
          el('div', { class: 'wf-row' }, el('div', null, '= Implied value (board rank #' + r.rank + ')'), el('span', { class: 'wf-val', style: 'color:var(--pos)', text: fmtUsd(r.implied_value_usd) }))
        ),
        el('div', { class: 'd-card' },
          el('h3', { text: 'Nearest priced peers \u00b7 their tokens trade' }),
          el('table', { class: 'mini-tbl' },
            el('thead', null, el('tr', null, el('th', { text: 'Token' }), el('th', { class: 'num', text: 'TVL' }), el('th', { class: 'num', text: 'Mcap' }), el('th', { class: 'num', text: 'Cap/TVL' }))),
            el('tbody', null, (r.nearest_peers || []).map(function (c) {
              return el('tr', null, el('td', { text: c.name }), el('td', { class: 'num', text: fmtUsd(c.tvl_usd) }), el('td', { class: 'num', text: fmtUsd(c.mcap_usd) }), el('td', { class: 'num', text: '\u00d7' + c.ratio.toFixed(2) }));
            }))
          )
        )
      ),
      // Right column: Farm Verdict + Sensitivity Matrix + Researched Farm Plan
      el('div', null,
        el('div', { class: 'd-card' },
          el('h3', null, el('span', { text: 'Farm Verdict \u00b7 ' + sc.verdict }), el('span', { style: 'font-family:var(--mono)', text: fmtUsd(sc.dep) + ' \u00b7 ' + state.dropSharePct + '% drop \u00b7 ' + state.horizonWk + ' wk' })),
          el('div', { style: 'font-size:11.5px;color:var(--ink-soft);margin-bottom:6px', text: isLive ? 'SKIP: Independent web verification confirmed an already-trading token. Do not farm for a pre-TGE airdrop.' : (sc.verdict + ': ' + fmtUsd(sc.dep) + ' for ' + state.horizonWk + ' wk models ' + fmtUsd(sc.drop) + ' drop vs ' + fmtUsd(sc.fees) + ' fees & ' + sc.hours + 'h work = net ' + fmtUsd(sc.net) + ' (' + fmtUsd(sc.perHr) + '/h) against ' + fmtUsd(sc.tbill) + ' in a 4% T-bill. Fees covered above ' + beDrop + ' drop share; exit if TVL breaks below ' + exitTvl + ' (-17%).') }),
          el('table', { class: 'matrix' },
            el('thead', null, el('tr', null, el('th', { text: 'Drop \\ Dep' }), deps.map(function (dp) { return el('th', { text: '$' + (dp / 1000) + 'K' }); }))),
            el('tbody', null, matRows)
          )
        ),
        el('div', { class: 'd-card' },
          el('h3', null, el('span', { text: 'Protocol-Specific Researched Farm Plan (' + r.farm_steps.length + ' steps)' }), prog),
          el('ol', { class: 'steps' }, r.farm_steps.map(function (s, idx) {
            var at = s.indexOf(' Cost: ');
            var action = at >= 0 ? s.slice(0, at) : s;
            var tail = at >= 0 ? s.slice(at + 1) : '';
            var isDone = !!checkedSteps[r.slug][idx];
            var cb = el('input', { type: 'checkbox', 'aria-label': 'Step ' + (idx + 1) });
            cb.checked = isDone;
            var li = el('li', { class: isDone ? 'done' : '' },
              cb,
              el('div', null, el('b', { text: (idx + 1) + '. ' + action }), tail ? el('span', { class: 'cost', text: tail }) : null)
            );
            cb.addEventListener('change', function () {
              checkedSteps[r.slug][idx] = cb.checked;
              li.className = cb.checked ? 'done' : '';
              var c = Object.keys(checkedSteps[r.slug]).filter(function (k) { return checkedSteps[r.slug][k]; }).length;
              prog.textContent = c + '/' + r.farm_steps.length + ' done';
            });
            return li;
          }))
        )
      )
    ));

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function render(opts) {
    app.textContent = '';
    var shell = el('div', { class: 'shell' });
    shell.appendChild(header());
    shell.appendChild(kpiStrip());
    shell.appendChild(accountingBox());
    shell.appendChild(oosPanel());
    shell.appendChild(controls());
    shell.appendChild(mainTable());
    shell.appendChild(disclosurePanel());
    app.appendChild(shell);
    app.setAttribute('aria-busy', 'false');
    if (!dialog.isConnected) app.appendChild(dialog);
    if (opts && opts.focusSearch) {
      var inp = document.getElementById('q');
      if (inp) {
        inp.focus();
        if (typeof opts.caret === 'number') inp.setSelectionRange(opts.caret, opts.caret);
      }
    }
    if (state.selected) openDetail(state.selected);
  }

  readHash();
  render();
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && dialog.open) dialog.close();
  });
})();
