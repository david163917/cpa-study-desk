const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const fs = require('fs');
const path = require('path');

let win;
const dataFile = () => path.join(app.getPath('userData'), 'cpa-study-data.json');
function createWindow() {
  win = new BrowserWindow({
    width: 1440, height: 940, minWidth: 1080, minHeight: 720,
    title: 'CPA Study Desk', backgroundColor: '#090a0c',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

ipcMain.handle('data:load', () => {
  try { return fs.existsSync(dataFile()) ? JSON.parse(fs.readFileSync(dataFile(), 'utf8')) : null; }
  catch (e) { return { __error: e.message }; }
});
ipcMain.handle('data:save', (_e, data) => {
  fs.mkdirSync(path.dirname(dataFile()), { recursive: true });
  const tmp = dataFile() + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8'); fs.renameSync(tmp, dataFile()); return true;
});
ipcMain.handle('file:import', async () => {
  const result = await dialog.showOpenDialog(win, { properties: ['openFile', 'multiSelections'], filters: [{ name: 'JSON 題庫／備份', extensions: ['json'] }] });
  if (result.canceled) return [];
  return result.filePaths.map(filePath => ({ name: path.basename(filePath), content: fs.readFileSync(filePath, 'utf8') }));
});
ipcMain.handle('file:export', async (_e, payload) => {
  const result = await dialog.showSaveDialog(win, { defaultPath: payload.filename || 'CPA-Study-Backup.json', filters: [{ name: 'JSON', extensions: ['json'] }] });
  if (result.canceled || !result.filePath) return false;
  fs.writeFileSync(result.filePath, JSON.stringify(payload.data, null, 2), 'utf8'); return true;
});
ipcMain.handle('app:openExternal', (_e, url) => shell.openExternal(url));
