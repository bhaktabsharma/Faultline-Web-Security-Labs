const assert = require("assert");
const fs = require("fs");
const path = require("path");

const src = fs.readFileSync(path.join(__dirname, "..", "server.js"), "utf8");
assert.match(src, /const HOST = process\.env\.HOST \|\| "127\.0\.0\.1"/);
assert.match(src, /app\.listen\(PORT,\s*HOST,/);
console.log("PASS: server.js binds 127.0.0.1 by default");
