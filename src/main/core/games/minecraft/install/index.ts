import type { Distribution } from '@shared/games/minecraft/types'
import type { Installer } from './types'
import { vanillaInstaller, paperInstaller, fabricInstaller } from './simple'
import { forgeInstaller } from './forge'
import { neoforgeInstaller } from './neoforge'
import { quote, t } from '@shared/i18n'

const REGISTRY: Record<Distribution, Installer> = {
  vanilla: vanillaInstaller,
  paper: paperInstaller,
  fabric: fabricInstaller,
  forge: forgeInstaller,
  neoforge: neoforgeInstaller
}

export function installerFor(distribution: Distribution): Installer {
  const installer = REGISTRY[distribution]
  if (!installer) {
    throw new Error(t('core.mc.install.noInstaller', { distribution: quote(distribution) }))
  }
  return installer
}

export type { Installer, InstallContext, InstallResult, LaunchPlan } from './types'
