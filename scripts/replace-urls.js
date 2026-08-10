const fs = require('fs');
const path = require('path');

const targetDirs = [
  path.join(__dirname, '../apps/admin/src'),
  path.join(__dirname, '../apps/web/src')
];

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      results.push(file);
    }
  });
  return results;
}

targetDirs.forEach(dir => {
  const files = walk(dir);
  files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Replace double quote literal
    content = content.replace(/fetch\("http:\/\/localhost:\d+(.*?)"\)/g, 'fetch(`${process.env.NEXT_PUBLIC_API_URL}$1`)');
    // Replace single quote literal
    content = content.replace(/fetch\('http:\/\/localhost:\d+(.*?)'\)/g, 'fetch(`${process.env.NEXT_PUBLIC_API_URL}$1`)');
    // Replace backtick literal (which might already have template variables inside)
    content = content.replace(/fetch\(`http:\/\/localhost:\d+(.*?)`\)/g, 'fetch(`${process.env.NEXT_PUBLIC_API_URL}$1`)');
    
    // For fetch with options (e.g. fetch("...", { ... }))
    content = content.replace(/fetch\("http:\/\/localhost:\d+(.*?)",/g, 'fetch(`${process.env.NEXT_PUBLIC_API_URL}$1`,');
    content = content.replace(/fetch\('http:\/\/localhost:\d+(.*?)',/g, 'fetch(`${process.env.NEXT_PUBLIC_API_URL}$1`,');
    content = content.replace(/fetch\(`http:\/\/localhost:\d+(.*?)`,/g, 'fetch(`${process.env.NEXT_PUBLIC_API_URL}$1`,');

    fs.writeFileSync(file, content);
  });
});
console.log('Done replacing hardcoded URLs.');
