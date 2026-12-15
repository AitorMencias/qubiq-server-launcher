import { PROJECT } from '@shared/about'
import {
  UPDATE_CHECK_INTERVAL_MS,
  isNewerVersion,
  parseVersion,
  type AppUpdate,
  type AppUpdateCheck
} from '@shared/appUpdate'
import { HttpError, fetchJsonDirect } from './net/http'
import { readSettings, updateSettings } from './settings/manager'

/**
 * Aviso de versión nueva de la app.
 *
 * Al abrir la app, como mucho una vez al día, se pregunta a GitHub cuál es la
 * última release. No se descarga nada: si es más nueva que la instalada, la
 * interfaz lo dice con un botón que abre su página en el navegador. Sin red, o
 * si GitHub falla, no se dice nada y se vuelve a intentar la próxima vez.
 *
 * Va en el proceso principal porque la ventana no puede hablar con fuera (CSP
 * y `security.ts`). La versión instalada se inyecta: el núcleo no conoce Electron.
 */

/** `https://github.com/<dueño>/<repo>` → la API de su última release. */
export function latestReleaseApi(repository: string = PROJECT.repository): string {
  const path = new URL(repository).pathname.replace(/^\/+|\/+$/g, '')
  return `https://api.github.com/repos/${path}/releases/latest`
}

/**
 * La respuesta de `releases/latest`, si es una versión estable publicada.
 * GitHub ya deja fuera los borradores y las prereleases; se comprueba igual.
 */
export function parseLatestRelease(body: unknown, repository: string = PROJECT.repository): AppUpdate | null {
  if (!body || typeof body !== 'object') return null
  const release = body as { tag_name?: unknown; draft?: unknown; prerelease?: unknown }
  if (release.draft === true || release.prerelease === true) return null
  if (typeof release.tag_name !== 'string' || !parseVersion(release.tag_name)) return null
  const tag = release.tag_name.trim()
  return {
    version: tag.replace(/^v/, ''),
    // Se monta aquí en vez de usar el `html_url` de la respuesta: lo que se
    // abre en el navegador es siempre una página del repositorio del proyecto.
    url: `${repository}/releases/tag/${encodeURIComponent(tag)}`
  }
}

/** Lo que hay que enseñar con lo ya sabido: una versión más nueva y no cerrada. */
export function pendingUpdate(check: AppUpdateCheck | undefined, current: string): AppUpdate | null {
  const latest = check?.latest
  if (!latest || !isNewerVersion(latest.version, current)) return null
  if (check.dismissed === latest.version) return null
  // Los ajustes son un fichero que se puede tocar a mano: no se abre nada que
  // no sea del repositorio del proyecto.
  if (!latest.url.startsWith(`${PROJECT.repository}/releases/`)) return null
  return latest
}

export interface CheckOptions {
  /** La versión instalada (`app.getVersion()`). */
  current: string
  now?: Date
  /** Para las pruebas: lo que contestaría GitHub. */
  fetchLatest?: () => Promise<unknown>
}

/**
 * Pregunta a GitHub si toca (no se ha preguntado en las últimas 24 h) y dice
 * si hay que avisar. Nunca lanza: sin red, sin aviso.
 */
export async function checkAppUpdate(options: CheckOptions): Promise<AppUpdate | null> {
  const settings = await readSettings()
  if (settings.checkUpdates === false) return null

  const now = options.now ?? new Date()
  const previous = settings.updateCheck
  const last = previous ? Date.parse(previous.checkedAt) : NaN
  // Una fecha en el futuro (el reloj se movió) no deja sin preguntar para siempre.
  const fresh = !Number.isNaN(last) && last <= now.getTime() && now.getTime() - last < UPDATE_CHECK_INTERVAL_MS
  if (fresh) return pendingUpdate(previous, options.current)

  let latest: AppUpdate | null
  try {
    const body = await (options.fetchLatest ?? (() => fetchJsonDirect<unknown>(latestReleaseApi(), 10_000)))()
    latest = parseLatestRelease(body)
  } catch (err) {
    // Un repositorio sin ninguna release contesta 404: es una respuesta, no un fallo.
    if (err instanceof HttpError && err.status === 404) latest = null
    else return pendingUpdate(previous, options.current)
  }

  const check: AppUpdateCheck = { checkedAt: now.toISOString(), latest }
  if (previous?.dismissed) check.dismissed = previous.dismissed
  await updateSettings({ updateCheck: check }).catch(() => undefined)
  return pendingUpdate(check, options.current)
}

/** El usuario ha cerrado el aviso de esta versión: no se vuelve a enseñar. */
export async function dismissAppUpdate(version: string): Promise<void> {
  const { updateCheck } = await readSettings()
  if (!updateCheck || updateCheck.latest?.version !== version) return
  await updateSettings({ updateCheck: { ...updateCheck, dismissed: version } })
}
