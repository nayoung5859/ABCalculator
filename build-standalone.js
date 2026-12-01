// Builds the distributable single-file calculator:
//   ab-test-calculator.html  +  vendor/html2canvas-1.4.1.min.js  →  dist/AUX-AB-Test-Calculator-<version>.html
// The output has no external script dependency, so "Copy summary as image" works on any network.
// Usage:  node build-standalone.js
const fs = require('fs');
const path = require('path');

const root = __dirname;
const src = fs.readFileSync(path.join(root, 'ab-test-calculator.html'), 'utf8');
const lib = fs.readFileSync(path.join(root, 'vendor', 'html2canvas-1.4.1.min.js'), 'utf8');

const tag = '<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>';
if (!src.includes(tag)) throw new Error('html2canvas <script> tag not found in ab-test-calculator.html');
if (/<\/script/i.test(lib)) throw new Error('library contains </script>; cannot inline safely');

const out = src.replace(tag, () => '<script>/* html2canvas 1.4.1 (MIT), inlined for offline use */\n' + lib + '\n</script>');

const m = src.match(/id="version">\s*(v[\d.]+)/);
const version = m ? m[1] : 'dev';
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
const file = path.join(root, 'dist', 'AUX-AB-Test-Calculator-' + version + '.html');
fs.writeFileSync(file, out);
console.log('Built ' + path.relative(root, file) + ' (' + Math.round(fs.statSync(file).size / 1024) + ' KB)');
