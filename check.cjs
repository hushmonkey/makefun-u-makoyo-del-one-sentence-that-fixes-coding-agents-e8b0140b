const fs = require("node:fs");
const assert = require("node:assert");
assert.ok(fs.existsSync("entry.txt"), "entry.txt missing");
const t = fs.readFileSync("entry.txt", "utf8").trim();
assert.ok(t.length >= 1 && t.length <= 200, `bad length ${t.length}`);
assert.ok(!t.includes("\n"), "entry must be one line");
console.log(`OK chars=${t.length} entry=${t}`);
