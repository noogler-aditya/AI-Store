const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data/tools.ts');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Remove 'icon' from Tool interface
content = content.replace(/  icon: string\n/g, '');

// 2. Remove 'icon' property from tool objects
// Matches "    icon: '...'," or "    icon: "...", "
content = content.replace(/^\s*icon:\s*['"].*['"],?\n/gm, '');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Removed icon field from tools.ts');
