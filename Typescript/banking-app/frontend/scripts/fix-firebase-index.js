const fs = require('fs');
const path = require('path');

const browserDir = path.join(__dirname, '..', 'dist', 'banking-ui', 'browser');
const sourceFile = path.join(browserDir, 'index.csr.html');
const targetFile = path.join(browserDir, 'index.html');

if (!fs.existsSync(sourceFile)) {
  console.error(`Expected Angular build output not found at ${sourceFile}`);
  process.exit(1);
}

fs.copyFileSync(sourceFile, targetFile);
console.log(`Created Firebase-compatible entrypoint at ${targetFile}`);
