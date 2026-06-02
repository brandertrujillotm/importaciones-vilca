const fs = require('fs');

let content = fs.readFileSync('lib/products.ts', 'utf8');

const pricesMap = {
  1: 'S/ 480',
  2: 'S/ 550',
  3: 'S/ 180',
  4: 'S/ 120',
  5: 'S/ 150',
  6: 'S/ 620',
  7: 'S/ 390',
  8: 'S/ 350',
  9: 'S/ 320',
  10: 'S/ 380',
  11: 'S/ 45',
  12: 'S/ 55',
  13: 'S/ 85',
  14: 'S/ 65',
  15: 'S/ 420',
  16: 'S/ 580',
  17: 'S/ 110',
  18: 'S/ 35',
  19: 'S/ 290',
  20: 'S/ 750'
};

content = content.replace(/id:\s*(\d+),[\s\S]*?price:\s*'([^']+)'/g, (match, id, oldPrice) => {
  const newPrice = pricesMap[parseInt(id)] || oldPrice;
  return match.replace(`price: '${oldPrice}'`, `price: '${newPrice}'`);
});

fs.writeFileSync('lib/products.ts', content);
