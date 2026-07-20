// Tiny CI test: fail the build if the page is missing its login or dashboard.
// This is "your rule" — CI runs it on every PR.
import { readFileSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const required = ['id="login"', 'id="dashboard"', 'Login', 'Dashboard'];
const missing = required.filter((s) => !html.includes(s));

if (missing.length > 0) {
  console.error('CI FAILED — index.html is missing:', missing);
  process.exit(1);
}
console.log('CI PASSED — page has both a login and a dashboard.');
