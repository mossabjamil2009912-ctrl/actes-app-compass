const { app, BrowserWindow, shell } = require("electron");

const APP_URL = "https://actes-app-compass.lovable.app";
const HOME = new URL(APP_URL).origin;

// Floating back button injected into every opened app so the user can return to the launcher.
const BACK_BUTTON = `(() => {
  if (document.getElementById("actes-back")) return;
  const b = document.createElement("a");
  b.id = "actes-back"; b.href = ${JSON.stringify(APP_URL + "/")};
  b.textContent = "→ رجوع"; b.title = "الرجوع إلى تطبيقات أكتس";
  b.style.cssText = "position:fixed;top:12px;right:12px;z-index:2147483647;padding:6px 12px;border-radius:999px;background:#e3262d;color:#fff;font:600 13px system-ui,sans-serif;text-decoration:none;box-shadow:0 3px 10px rgba(0,0,0,.25);direction:rtl";
  document.body.appendChild(b);
})();`;

function createWindow() {
  const win = new BrowserWindow({
    width: 1366, height: 820, minWidth: 900, minHeight: 600, autoHideMenuBar: true, title: "تطبيقات أكتس",
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });
  win.webContents.on("did-finish-load", () => {
    const url = win.webContents.getURL();
    if (!url.startsWith(HOME)) win.webContents.executeJavaScript(BACK_BUTTON).catch(() => {});
  });
  win.webContents.on("did-navigate-in-page", () => {
    if (!win.webContents.getURL().startsWith(HOME)) win.webContents.executeJavaScript(BACK_BUTTON).catch(() => {});
  });
  win.loadURL(APP_URL);
}

app.on("web-contents-created", (_event, contents) => {
  contents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) { contents.loadURL(url); }
    return { action: "deny" };
  });
});

if (!app.requestSingleInstanceLock()) app.exit(0);
app.on("second-instance", () => {
  const [win] = BrowserWindow.getAllWindows();
  if (win?.isMinimized()) win.restore();
  win?.focus();
});
app.on("window-all-closed", () => app.quit());
app.whenReady().then(createWindow);
