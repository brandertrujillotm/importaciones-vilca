const fs = require('fs');

let content = fs.readFileSync('lib/products.ts', 'utf8');

function toTitleCase(str) {
  return str.split(' ').map(word => {
    // If word has numbers or dashes, keep it as is (likely a model number)
    if (/[0-9-]/.test(word) && word === word.toUpperCase()) {
      return word;
    }
    // Special cases
    if (word.toUpperCase() === 'WIFI') return 'WiFi';
    if (word.toUpperCase() === 'LCD') return 'LCD';
    if (word.toUpperCase() === 'SD') return 'SD';
    if (word.toUpperCase() === 'KIT') return 'Kit';
    
    // Words like C/Cámara
    if (word.includes('/')) {
      return word.split('/').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('/');
    }
    // Otherwise Title Case
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }).join(' ');
}

function fixDescription(str) {
  let s = str.trim();
  if (!s) return s;
  s = s.charAt(0).toUpperCase() + s.slice(1);
  if (!s.endsWith('.')) {
    s += '.';
  }
  return s;
}

content = content.replace(/name:\s*'([^']+)'/g, (match, name) => {
  return `name: '${toTitleCase(name)}'`;
});

content = content.replace(/description:\s*'([^']+)'/g, (match, desc) => {
  return `description: '${fixDescription(desc)}'`;
});

fs.writeFileSync('lib/products.ts', content);
