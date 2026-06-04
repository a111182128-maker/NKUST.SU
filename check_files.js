import fs from 'fs';
console.log('App.tsx exists?', fs.existsSync('./src/App.tsx'));
console.log('src dir exists?', fs.existsSync('./src'));
console.log('data.ts exists?', fs.existsSync('./src/data.ts'));
