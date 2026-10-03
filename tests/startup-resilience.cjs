const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');
const serviceWorker = fs.readFileSync('service-worker.js', 'utf8');
const encrypted = fs.readFileSync('shops-bootstrap.bin');

assert.match(html, /fetch\('\/shops-bootstrap\.bin'/);
assert.match(html, /controller\.abort\(\), 3000/);
assert.match(html, /dataset\.startupReload = 'true'/);
assert.match(serviceWorker, /'\/shops-bootstrap\.bin'/);
assert.equal(encrypted.subarray(0, 4).toString('ascii'), 'IKS1');

const partA = [72,83,121,182,108,32,21,132,202,84,134,63,69,83,141,147,109,186,126,137,232,165,67,99,174,248,231,113,249,65,0,185];
const partB = [126,114,109,6,85,129,144,44,180,104,9,109,244,137,56,151,23,147,19,89,17,113,103,150,90,61,61,208,28,150,226,35];
const key = Buffer.from(partA.map((value, index) => value ^ partB[index]));
const decipher = crypto.createDecipheriv('aes-256-gcm', key, encrypted.subarray(4, 16));
decipher.setAuthTag(encrypted.subarray(-16));
const snapshot = JSON.parse(Buffer.concat([
  decipher.update(encrypted.subarray(16, -16)),
  decipher.final()
]).toString('utf8'));
assert.ok(Array.isArray(snapshot.shops) && snapshot.shops.length >= 900);

console.log(`PASS: ${snapshot.shops.length} bundled shops decrypt and web startup falls back after 3 seconds.`);
