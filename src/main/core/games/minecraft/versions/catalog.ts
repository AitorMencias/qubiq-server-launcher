import type { Distribution, DistributionVersion, VersionId } from '@shared/games/minecraft/types'
import * as mojang from './mojang'
import * as paper from './paper'
import * as fabric from './fabric'
import * as forge from './forge'
import * as neoforge from './neoforge'
import { t } from '@shared/i18n'

/**
 * Catálogo unificado (§5). Cruza el manifiesto de Mojang —que es quien manda en
 * el ORDEN cronológico (§4.6)— con lo que cada distribución soporta realmente.
 *
 * Consecuencia práctica: nunca se ofrece al usuario una versión que la
 * distribución elegida no pueda instalar.
 */

/**
 * Cuántas versiones del principio se comprueban contra Paper. Más allá de las
 * primeras siempre hay build estable, y cada comprobación es una petición.
 */
const EXPERIMENTAL_LOOKAHEAD = 5

export interface CatalogOptions {
  force?: boolean
  /** Incluir snapshots y versiones antiguas. Apagado por defecto (§3). */
  includeUnstable?: boolean
}

/** Versiones ofrecibles para una distribución, más recientes primero. */
export async function versionsFor(
  distribution: Distribution,
  options: CatalogOptions = {}
): Promise<DistributionVersion[]> {
  const { force = false, includeUnstable = false } = options

  const mojangVersions = await mojang.listVersions(force)
  // El orden del manifiesto es la única referencia fiable (§4.6).
  const order = new Map<string, VersionId>()
  for (const v of mojangVersions) order.set(v.id, v)

  const supported = await supportedIds(distribution, force)

  const result: DistributionVersion[] = []
  for (const id of supported) {
    const meta = order.get(id)
    if (!meta) continue // La distribución declara una versión que Mojang no lista.
    if (!includeUnstable && meta.channel !== 'release') continue
    result.push({
      minecraftVersion: id,
      channel: meta.channel,
      recommended: false
    })
  }

  result.sort((a, b) => {
    const ai = order.get(a.minecraftVersion)!.orderIndex
    const bi = order.get(b.minecraftVersion)!.orderIndex
    return ai - bi
  })

  // Paper publica la versión nueva de Minecraft con builds experimentales días
  // antes del primer estable. Antes se ocultaban, pero eso dejaba sin instalar
  // la versión recién salida durante días; ahora se ofrecen marcadas para que
  // la interfaz avise y el usuario decida. Solo se miran las primeras: las
  // antiguas ya tienen build estable, y cada consulta queda en caché.
  if (distribution === 'paper') {
    for (let i = 0; i < EXPERIMENTAL_LOOKAHEAD && i < result.length; i++) {
      if (await paper.hasStableLatestBuild(result[i]!.minecraftVersion)) break
      result[i]!.experimental = true
    }
  }

  // NeoForge publica betas de cada versión nueva antes de la primera estable,
  // y algunas versiones se quedaron solo con betas. El catálogo trae todas de
  // una vez, así que aquí no hace falta limitarse a las primeras.
  if (distribution === 'neoforge') {
    const stable = await neoforge.stableMinecraftVersions(force)
    for (const version of result) {
      if (!stable.has(version.minecraftVersion)) version.experimental = true
    }
  }

  // La recomendada es la primera que se puede instalar sin avisos.
  const recommended = result.find((v) => !v.experimental) ?? result[0]
  if (recommended) recommended.recommended = true
  return result
}

async function supportedIds(distribution: Distribution, force: boolean): Promise<string[]> {
  switch (distribution) {
    case 'vanilla': {
      const all = await mojang.listVersions(force)
      return all.map((v) => v.id)
    }
    case 'paper':
      return paper.listVersions(force)
    case 'fabric':
      return fabric.listVersions(force)
    case 'forge':
      return forge.listVersions(force)
    case 'neoforge':
      return neoforge.listVersions(force)
  }
}

/**
 * Versión que la app propone por defecto: la última de esa distribución que no
 * esté en pruebas. Nunca devuelve una experimental si hay alternativa.
 */
export async function defaultVersionFor(distribution: Distribution): Promise<string> {
  const versions = await versionsFor(distribution)
  const pick = versions.find((v) => v.recommended) ?? versions[0]
  if (!pick) {
    throw new Error(t('core.mc.versions.none', { distribution }))
  }
  return pick.minecraftVersion
}

/** Java que necesita la combinación elegida (§4.7). */
export async function javaMajorFor(minecraftVersion: string): Promise<number> {
  return mojang.requiredJavaMajor(minecraftVersion)
}
