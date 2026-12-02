const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('stagePOS',{printHTML:(html,printerName)=>ipcRenderer.invoke('print-html',{html,printerName})});
