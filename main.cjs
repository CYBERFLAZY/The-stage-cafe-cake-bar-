const {app,BrowserWindow,ipcMain}=require('electron');
const path=require('path');
function createWindow(){const win=new BrowserWindow({width:1440,height:900,minWidth:1024,minHeight:700,webPreferences:{preload:path.join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false}});win.loadFile(path.join(__dirname,'..','index.html'));}
app.whenReady().then(()=>{createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()})});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
ipcMain.handle('print-html',async(event,{html,printerName})=>{const w=new BrowserWindow({show:false,webPreferences:{sandbox:true}});await w.loadURL('data:text/html;charset=utf-8,'+encodeURIComponent(html));return new Promise(resolve=>w.webContents.print({silent:!!printerName,deviceName:printerName||undefined,printBackground:true},(success,failureReason)=>{w.close();resolve({success,failureReason})}))});
