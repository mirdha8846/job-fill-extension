const fs = require('fs');
const path = require('path');

// 1x1 transparent PNG as placeholder
const pixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
const dir = path.join(__dirname, 'assets', 'icons');
fs.mkdirSync(dir, { recursive: true });

[16, 32, 48, 128].forEach(size => {
  fs.writeFileSync(path.join(dir, `icon${size}.png`), pixel);
});
console.log('Placeholder icons generated.');
