/**
 * Aviso de versión nueva de la app (1.1.0).
 *
 * Solo avisa: la app no descarga ni instala nada. Sin firma de código, una
 * actualización automática instalaría sola en todos los equipos una release
 * mala, con el HTTPS como única garantía (ANALISIS.md §19.30).
 */

/** Una versión publicada más nueva que la instalada. */
export interface AppUpdate {
  /** Versión semántica sin la «v» de la etiqueta: `1.1.0`. */
  version: string
  /** La página de la release en GitHub, siempre del repositorio del proyecto. */
  url: string
}

/** Lo que se guarda en los ajustes para preguntar como mucho una vez al día. */
export interface AppUpdateCheck {
  /** Cuándo contestó GitHub por última vez (ISO). Un fallo no cuenta. */
  checkedAt: string
  /** La última release publicada, o null si no hay ninguna que valga. */
  latest: AppUpdate | null
  /** La versión cuyo aviso cerró el usuario: no se vuelve a enseñar. */
  dismissed?: string
}

/** Entre una consulta y la siguiente. */
export const UPDATE_CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000

/** `1.2.3` (con o sin «v») en sus tres números; null si no es una versión estable. */
export function parseVersion(text: string): [number, number, number] | null {
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(text.trim())
  if (!match) return null
  return [Number(match[1]), Number(match[2]), Number(match[3])]
}

/** ¿Es `candidate` más nueva que `current`? Si alguna no se entiende, no. */
export function isNewerVersion(candidate: string, current: string): boolean {
  const a = parseVersion(candidate)
  const b = parseVersion(current)
  if (!a || !b) return false
  for (let i = 0; i < 3; i++) {
    if (a[i]! !== b[i]!) return a[i]! > b[i]!
  }
  return false
}
