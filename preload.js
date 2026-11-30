const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('blogAuto', {
  saveArticle: (article) => ipcRenderer.invoke('save-article', article),
  openNaver: () => ipcRenderer.invoke('open-naver'),
  saveImage: (dataUrl, filename) => ipcRenderer.invoke('save-image', dataUrl, filename)
});