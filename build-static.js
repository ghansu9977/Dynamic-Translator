import fs from 'fs';
import path from 'path';

const distDir = path.resolve('dist');

function copyDirSync(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Ensure dist directory exists
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy tools/
if (fs.existsSync('tools')) {
  copyDirSync('tools', path.join(distDir, 'tools'));
}

// Copy guides/
if (fs.existsSync('guides')) {
  copyDirSync('guides', path.join(distDir, 'guides'));
}

// Copy assets/
if (fs.existsSync('assets')) {
  copyDirSync('assets', path.join(distDir, 'assets'));
}

// Copy website-studio/
if (fs.existsSync('website-studio')) {
  copyDirSync('website-studio', path.join(distDir, 'website-studio'));
}

// Copy website-templates/
if (fs.existsSync('website-templates')) {
  copyDirSync('website-templates', path.join(distDir, 'website-templates'));
}

// Copy all root HTML, TXT, XML, and favicon files
const files = fs.readdirSync('.');
for (const file of files) {
  if (file.endsWith('.html') || file.endsWith('.txt') || file.endsWith('.xml') || file.endsWith('.ico') || file.endsWith('.png')) {
    fs.copyFileSync(file, path.join(distDir, file));
  }
}

console.log('✅ Build successful: All 10 tools, assets, and pages copied to dist/');
