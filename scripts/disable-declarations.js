const fs = require('fs');
const path = require('path');

const servicesDir = path.join(__dirname, '../services');
const list = fs.readdirSync(servicesDir);

list.forEach(dir => {
  const tsconfigPath = path.join(servicesDir, dir, 'tsconfig.json');
  if (fs.existsSync(tsconfigPath)) {
    let content = fs.readFileSync(tsconfigPath, 'utf8');
    content = content.replace(/"declaration": true,/g, '"declaration": false,');
    fs.writeFileSync(tsconfigPath, content);
  }
});
console.log('Disabled declarations!');
