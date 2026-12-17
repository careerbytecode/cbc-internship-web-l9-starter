// app/f_stats.js: F3 Stats: GET /api/stats gives how many answers there are, how many of each label, and the average score.
'use strict';
const METHOD = 'GET'; const PATH = '/api/stats'; const NEED_KEY = false;
const DOES = 'Totals per label and the average score';

function handle(ctx, query, body) {
  const labels = {};
  for (const r of ctx.store.rows) labels[r.label] = (labels[r.label] || 0) + 1;
  const sorted = {}; for (const k of Object.keys(labels).sort()) sorted[k] = labels[k];
  const nums = ctx.store.rows.map((r) => r.output.score).filter((s) => typeof s === 'number');
  const avg = nums.length ? Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 10) / 10 : null;
  return [200, { total: ctx.store.rows.length, labels: sorted, avg_score: avg }];
}

module.exports = { METHOD, PATH, NEED_KEY, DOES, handle };
