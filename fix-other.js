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
      let modified = false;
      
      if (content.includes("from '../context/")) {
        content = content.replace(/from '\.\.\/context\//g, "from '../../context/");
        modified = true;
      }
      if (content.includes("from '../config/")) {
        content = content.replace(/from '\.\.\/config\//g, "from '../../config/");
        modified = true;
      }
      
      if (modified) {
        fs.writeFileSync(fullPath, content);
        console.log('Fixed path in', fullPath);
      }
    }
  }
}

replaceInDir(path.join(__dirname, 'src', 'screens'));
