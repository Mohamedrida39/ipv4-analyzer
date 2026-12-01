// يولّد تنسيقات Tailwind ويدمجها في ملف واحد: index.html
const { execSync } = require('child_process');
const fs = require('fs');
const css = execSync('npx tailwindcss -i src/input.css --content src/index.html --minify', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const html = fs.readFileSync('src/index.html', 'utf8');
fs.writeFileSync('index.html', html.replace('/*__TAILWIND__*/', () => css.trimEnd()));
console.log('تم إنشاء index.html');
