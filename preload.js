const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('studyDesk', {
  load: () => ipcRenderer.invoke('data:load'),
  save: data => ipcRenderer.invoke('data:save', data),
  importFiles: () => ipcRenderer.invoke('file:import'),
  exportFile: payload => ipcRenderer.invoke('file:export', payload),
  openExternal: url => ipcRenderer.invoke('app:openExternal', url)
});
