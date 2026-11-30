const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1040, height: 820, minWidth: 760, minHeight: 680,
    backgroundColor: '#f5f7fb',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile('index.html');
}

ipcMain.handle('save-article', async (_event, article) => {
  const dir = path.join(app.getPath('documents'), 'BlogAuto');
  fs.mkdirSync(dir, { recursive: true });
  const safe = String(article.title || 'blog-post').replace(/[\\/:*?"<>|]/g, '_').slice(0, 80);
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const folder = path.join(dir, stamp + '_' + safe);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'article.md'), article.markdown || '', 'utf8');
  fs.writeFileSync(path.join(folder, 'metadata.json'), JSON.stringify({
    title: article.title, keyword: article.keyword, createdAt: new Date().toISOString()
  }, null, 2), 'utf8');
  return { ok: true, folder };
});

ipcMain.handle('open-naver', async () => {
  await shell.openExternal('https://blog.naver.com/');
  return true;
});

ipcMain.handle('save-image', async (_event, dataUrl, filename) => {
  if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
    throw new Error('올바른 이미지 데이터가 아닙니다.');
  }
  const dir = path.join(app.getPath('documents'), 'BlogAuto', 'images');
  fs.mkdirSync(dir, { recursive: true });
  const base64 = dataUrl.split(',')[1];
  const safe = String(filename || 'generated-image.png').replace(/[^a-zA-Z0-9._-]/g, '_');
  const full = path.join(dir, safe);
  fs.writeFileSync(full, Buffer.from(base64, 'base64'));
  return { ok: true, path: full };
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });