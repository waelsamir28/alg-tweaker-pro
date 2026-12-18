const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 650,
    title: 'ALG Tweaker Pro',
    icon: path.join(__dirname, '../public/images/icon.ico'),
    autoHideMenuBar: true, // إخفاء شريط القوائم العلوي ليظهر كبرنامج ويندوز أصلي
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // تحميل ملف الواجهة المبني بواسطة Vite
  mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
