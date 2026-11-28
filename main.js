
const { app, BrowserWindow, Menu } = require('electron');
const { autoUpdater } = require('electron-updater');

let mainWindow;
let splashWindow;

function createAboutWindow() {
    const aboutWindow = new BrowserWindow({
        width: 450,
        height: 420,
        resizable: false,
        autoHideMenuBar: true,
        title: 'About Study Pulse',
        icon: __dirname + '/assets/study-pulse-icon.ico',
        parent: mainWindow,
        modal: true,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    aboutWindow.loadFile('about.html');
}

function createWindow() {

    // Splash Screen
    splashWindow = new BrowserWindow({
        width: 500,
        height: 350,
        frame: false,
        resizable: false,
        center: true,
        alwaysOnTop: true,
        show: false,
        icon: __dirname + '/assets/study-pulse-icon.ico',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    splashWindow.loadFile('splash.html');

    splashWindow.once('ready-to-show', () => {
        splashWindow.show();
    });

    // Main Application Window
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        minWidth: 800,
        minHeight: 600,
        title: 'Study Pulse',
        icon: __dirname + '/assets/study-pulse-icon.ico',
        autoHideMenuBar: true,
        show: false,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    // Application Menu
    const appMenu = Menu.buildFromTemplate([
        {
            label: 'Study Pulse',
            submenu: [
                {
                    label: 'About Study Pulse',
                    click: () => createAboutWindow()
                },
                { type: 'separator' },
                {
                    label: 'Exit',
                    role: 'quit'
                }
            ]
        }
    ]);

    Menu.setApplicationMenu(appMenu);

    mainWindow.loadFile('index.html');

    mainWindow.once('ready-to-show', () => {
        if (splashWindow && !splashWindow.isDestroyed()) {
            splashWindow.close();
        }

        mainWindow.show();
    });
}


app.whenReady().then(() => {
    createWindow();

    // Auto Update
    if (app.isPackaged) {
        autoUpdater.crossOriginHeaders = () => [];

        autoUpdater.on('checking-for-update', () => {
            console.log('Checking for updates...');
        });

        autoUpdater.on('update-available', () => {
            console.log('New update available!');
        });

        autoUpdater.on('update-not-available', () => {
            console.log('Study Pulse is up to date.');
        });

        autoUpdater.on('error', (error) => {
            console.error('Update error:', error);
        });

        autoUpdater.checkForUpdatesAndNotify();
    }

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});


app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
