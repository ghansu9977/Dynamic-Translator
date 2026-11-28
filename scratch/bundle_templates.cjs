const fs = require('fs');
const path = require('path');

// 1. Bundle Christmas Templates
const xPath = path.join(__dirname, '..', 'assets', 'images', 'christmas-template-pack-2026', 'christmas-template-pack-2026', 'templates.json');
const xOut = path.join(__dirname, '..', 'assets', 'js', 'christmas-templates-data.js');
if (fs.existsSync(xPath)) {
  const json = fs.readFileSync(xPath, 'utf8');
  fs.writeFileSync(xOut, 'window.CHRISTMAS_TEMPLATES = ' + json + ';\n', 'utf8');
  console.log('✅ Generated assets/js/christmas-templates-data.js (' + fs.statSync(xOut).size + ' bytes)');
}

// 2. Bundle New Year Templates
const nyPath = path.join(__dirname, '..', 'assets', 'images', 'new-year-template-pack-2027', 'new-year-template-pack-2027', 'templates.json');
const nyOut = path.join(__dirname, '..', 'assets', 'js', 'new-year-templates-data.js');
if (fs.existsSync(nyPath)) {
  const json = fs.readFileSync(nyPath, 'utf8');
  fs.writeFileSync(nyOut, 'window.NEW_YEAR_TEMPLATES = ' + json + ';\n', 'utf8');
  console.log('✅ Generated assets/js/new-year-templates-data.js (' + fs.statSync(nyOut).size + ' bytes)');
}
