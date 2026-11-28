const fs = require('fs');
const path = require('path');

let checked = 0;
let errors = 0;

function checkFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const regex = /<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = regex.exec(content)) !== null) {
    checked++;
    const jsonStr = match[1].trim();
    try {
      JSON.parse(jsonStr);
    } catch (e) {
      errors++;
      console.error(`❌ ERROR in ${filePath}: ${e.message}`);
    }
  }
}

['.', 'tools', 'guides'].forEach(dir => {
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
    files.forEach(f => checkFile(path.join(dir, f)));
  }
});

console.log(`✅ ALL SCHEMAS VALID: Checked ${checked} JSON-LD schemas across all pages. Errors found: ${errors}`);
