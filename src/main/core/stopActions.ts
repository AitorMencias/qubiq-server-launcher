import type { MessageKey } from '@shared/i18n'

/**
 * Lo que no se puede hacer con el servidor en marcha, cada cosa con su frase
 * entera («Hay que parar el servidor para crear un mundo.»). Antes se montaba
 * con un trozo de frase, y eso no se puede traducir: el orden de las palabras
 * cambia de un idioma a otro.
 */
export const STOP_FIRST = {
  update: 'core.stopFirst.update',
  changeVersion: 'core.stopFirst.changeVersion',
  changeSettings: 'core.stopFirst.changeSettings',
  changeProperties: 'core.stopFirst.changeProperties',
  changeRules: 'core.stopFirst.changeRules',
  changeDifficulty: 'core.stopFirst.changeDifficulty',
  changeStartFile: 'core.stopFirst.changeStartFile',
  createWorld: 'core.stopFirst.createWorld',
  switchWorld: 'core.stopFirst.switchWorld',
  deleteWorld: 'core.stopFirst.deleteWorld',
  renameWorld: 'core.stopFirst.renameWorld',
  restoreAutosave: 'core.stopFirst.restoreAutosave',
  deleteSave: 'core.stopFirst.deleteSave',
  removeBan: 'core.stopFirst.removeBan',
  installLoader: 'core.stopFirst.installLoader',
  removeLoader: 'core.stopFirst.removeLoader',
  installMod: 'core.stopFirst.installMod',
  addMod: 'core.stopFirst.addMod',
  removeMod: 'core.stopFirst.removeMod',
  toggleMod: 'core.stopFirst.toggleMod',
  updateMod: 'core.stopFirst.updateMod',
  reorderMods: 'core.stopFirst.reorderMods',
  togglePlugins: 'core.stopFirst.togglePlugins',
  deletePlugins: 'core.stopFirst.deletePlugins',
  editContentConfig: 'core.stopFirst.editContentConfig',
  installPlugin: 'core.stopFirst.installPlugin',
  removePlugin: 'core.stopFirst.removePlugin',
  editPluginConfig: 'core.stopFirst.editPluginConfig',
  installOxide: 'core.stopFirst.installOxide',
  removeOxide: 'core.stopFirst.removeOxide'
} as const satisfies Record<string, MessageKey>

export type StopAction = keyof typeof STOP_FIRST
