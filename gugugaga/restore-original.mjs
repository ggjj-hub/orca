import fs from 'node:fs';

const rendererDir = 'C:/Users/xiany/AppData/Local/Programs/orca/resources/app.asar.unpacked/out/renderer';
if (fs.existsSync(`${rendererDir}/index.html.bak`)) {
  fs.copyFileSync(`${rendererDir}/index.html.bak`, `${rendererDir}/index.html`);
}
if (fs.existsSync(`${rendererDir}/assets/App-zXMGo0g4.js.bak`)) {
  fs.copyFileSync(`${rendererDir}/assets/App-zXMGo0g4.js.bak`, `${rendererDir}/assets/App-zXMGo0g4.js`);
}
console.log('Restored original Orca renderer files.');
