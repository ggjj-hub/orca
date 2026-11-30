import fs from 'node:fs';

const htmlBak = 'C:/Users/xiany/AppData/Local/Programs/orca/resources/app.asar.unpacked/out/renderer/index.html.bak';
const htmlPath = 'C:/Users/xiany/AppData/Local/Programs/orca/resources/app.asar.unpacked/out/renderer/index.html';
const orig = fs.readFileSync(htmlBak, 'utf8');
const comment = '<!-- CSP is relaxed during development; electron-vite injects a stricter policy for production builds -->';
const tag = '<script type="module" src="file:///C:/Users/xiany/Documents/ChatGPT/orca/gugugaga/loader.js"></script>';
const paddedTag = tag.padEnd(comment.length, ' ');
const modified = orig.replace(comment, paddedTag);
if (Buffer.byteLength(orig) !== Buffer.byteLength(modified)) {
  throw new Error(`Byte length mismatch: ${Buffer.byteLength(orig)} vs ${Buffer.byteLength(modified)}`);
}
fs.writeFileSync(htmlPath, modified, 'utf8');
console.log('index.html equal-byte patched:', Buffer.byteLength(modified), 'bytes');

const appBak = 'C:/Users/xiany/AppData/Local/Programs/orca/resources/app.asar.unpacked/out/renderer/assets/App-zXMGo0g4.js.bak';
const appPath = 'C:/Users/xiany/AppData/Local/Programs/orca/resources/app.asar.unpacked/out/renderer/assets/App-zXMGo0g4.js';
const origApp = fs.readFileSync(appBak, 'utf8');
const modApp = origApp.replace(',edt=220,tdt=500,', ',edt=64 ,tdt=500,');
if (Buffer.byteLength(origApp) !== Buffer.byteLength(modApp)) {
  throw new Error(`App byte length mismatch: ${Buffer.byteLength(origApp)} vs ${Buffer.byteLength(modApp)}`);
}
fs.writeFileSync(appPath, modApp, 'utf8');
console.log('App-zXMGo0g4.js equal-byte patched:', Buffer.byteLength(modApp), 'bytes');
