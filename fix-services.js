const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes("from '../services/")) {
        content = content.replace(/from '\.\.\/services\//g, "from '../../services/");
        fs.writeFileSync(fullPath, content);
        console.log('Fixed services path', fullPath);
      }
    }
  }
}

replaceInDir(path.join(__dirname, 'src', 'screens'));
