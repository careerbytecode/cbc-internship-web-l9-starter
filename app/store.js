// app/store.js: every answer the app gives is saved, one JSON line per answer in a file (plain Node.js, nothing to install).
// One line at a time with appendFileSync: a crash never leaves half a file. Ids keep counting after a restart.
'use strict';
const fs = require('fs');
const path = require('path');

class Store {
  constructor(file) {
    this.file = file; fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
    this.rows = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
  }

  save(input, output) {
    const row = { id: this.rows.length ? this.rows[this.rows.length - 1].id + 1 : 1, at: Date.now(), input, output, label: String(output.label || '') };
    fs.appendFileSync(this.file, JSON.stringify(row) + '\n'); this.rows.push(row);
    return row.id;
  }

  recent(n = 10) {
    return this.rows.slice(-Math.max(0, n | 0)).reverse().map((r) => ({ id: r.id, input: r.input, output: r.output }));
  }

  count(label) {
    return label === undefined ? this.rows.length : this.rows.filter((r) => r.label === label).length;
  }
}

module.exports = { Store };
