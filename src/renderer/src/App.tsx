import { useCallback, useEffect, useState } from 'react'
import type { Diagnosis, GameId, InstanceState, LogLine, ProgressUpdate, UiMode } from '@shared/types'
import { GAME_IDS, appSubtitle, disclaimerLines, gameInfo, summaryLabel } from '@shared/games'
import { setLanguage, type Language } from '@shared/i18n'
import { GAME_UI } from './games'
import { GameChooser } from './GameChooser'
import { GameIcon } from './GameIcon'
import { ModeChooser } from './ModeChooser'
import { ServerPanel } from './ServerPanel'
import { LinkWizard } from './LinkWizard'
import { RemoteLinkPanel } from './RemoteLinkPanel'
import { RemoteServerPanel } from './RemoteServerPanel'
import { RemoteLinkGroup } from './RemoteLinkParts'
import type { RemoteLinksState } from '@shared/remote'
import type { AppUpdate } from '@shared/appUpdate'
import { SettingsScreen } from './SettingsScreen'
import { applyDocumentLanguage, t } from './i18n'

/** Límite de líneas en memoria: la consola no puede crecer sin fin. */
const MAX_LOG_LINES = 2000

interface Props {
  /** El idioma con el que se ha arrancado (el elegido o el de Windows). */
  initialLanguage: Language
  systemLanguage: Language
}

export function App({ initialLanguage, systemLanguage }: Props): React.JSX.Element {
  const [instances, setInstances] = useState<InstanceState[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  /**
   * Flujo de creación: juego (solo si hay más de uno), modo (como Vibe/Spec en
   * Kiro) y el asistente de ese juego en ese modo.
   */
  const [creating, setCreating] = useState<null | 'game' | 'choosing' | UiMode>(null)
  const [createGame, setCreateGame] = useState<GameId>(GAME_IDS[0]!)
  /** La configuración de la app, en el área principal en lugar de un servidor. */
  const [showSettings, setShowSettings] = useState(false)
  const [logs, setLogs] = useState<Record<string, LogLine[]>>({})
  const [players, setPlayers] = useState<Record<string, string[]>>({})
  /** Cuántos hay dentro en los juegos que no dan nombres (Satisfactory). */
  const [playerCounts, setPlayerCounts] = useState<Record<string, number | null>>({})
  /** Código para entrar en los juegos que van por relé (Valheim con crossplay). */
  const [joinCodes, setJoinCodes] = useState<Record<string, string | null>>({})
  const [progress, setProgress] = useState<ProgressUpdate | null>(null)
  const [diagnoses, setDiagnoses] = useState<Record<string, Diagnosis>>({})
  const [loadError, setLoadError] = useState<string | null>(null)
  // Se arranca en básico hasta saber qué prefiere el usuario: es el valor por
  // defecto del núcleo y evita un parpadeo a avanzado en el primer render.
  const [mode, setMode] = useState<UiMode>('basic')
  /**
   * El idioma en uso. Vive aquí para que cambiarlo vuelva a pintar todo el
   * árbol: los textos se piden al pintar, así que salen ya en el nuevo, y nada
   * se remonta (la consola y las pantallas abiertas siguen como estaban).
   */
  const [language, setLanguageState] = useState<Language>(initialLanguage)
  /** El elegido en la configuración; undefined si sigue al de Windows. */
  const [chosenLanguage, setChosenLanguage] = useState<Language | undefined>(undefined)
  /** Los otros QubiQ con los que está emparejado este (0.13.0). */
  const [links, setLinks] = useState<RemoteLinksState>({ links: [], defaultName: '', secureStorage: true })
  /** Lo abierto de otro QubiQ: la conexión (`server` null) o uno de sus servidores. */
  const [remoteView, setRemoteView] = useState<{ link: string; server: string | null } | null>(null)
  /** El asistente de «Conectar con otro QubiQ». */
  const [linking, setLinking] = useState(false)
  /** Lo que queda que decir tras quitar una conexión (que allí sigue apuntado). */
  const [linkNotice, setLinkNotice] = useState<{ text: string; warn: boolean } | null>(null)
  /** Versión nueva publicada que avisar (1.1.0). Solo se avisa: no se instala nada. */
  const [update, setUpdate] = useState<AppUpdate | null>(null)
  const [checkUpdates, setCheckUpdates] = useState(true)

  const refresh = useCallback(async () => {
    try {
      const list = await window.qubiq.instances.list()
      setInstances(list)
      setLoadError(null)
      setSelectedId((current) => {
        if (current && list.some((i) => i.manifest.id === current)) return current
        return list[0]?.manifest.id ?? null
      })
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : String(err))
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  useEffect(() => {
    void window.qubiq.settings
      .get()
      .then((settings) => {
        setMode(settings.uiMode)
        setChosenLanguage(settings.language)
        setCheckUpdates(settings.checkUpdates !== false)
      })
      .catch(() => undefined)
    // Pregunta a GitHub como mucho una vez al día; sin red, no dice nada.
    void window.qubiq.appUpdate
      .check()
      .then(setUpdate)
      .catch(() => undefined)
  }, [])

  async function changeCheckUpdates(enabled: boolean): Promise<void> {
    setCheckUpdates(enabled)
    if (!enabled) setUpdate(null)
    await window.qubiq.settings.update({ checkUpdates: enabled }).catch(() => undefined)
    if (enabled) setUpdate(await window.qubiq.appUpdate.check().catch(() => null))
  }

  function dismissUpdate(version: string): void {
    setUpdate(null)
    void window.qubiq.appUpdate.dismiss(version).catch(() => undefined)
  }

  function changeMode(next: UiMode): void {
    setMode(next)
    void window.qubiq.settings.update({ uiMode: next }).catch(() => undefined)
  }

  function changeLanguage(next: Language | undefined): void {
    const effective = next ?? systemLanguage
    setLanguage(effective)
    applyDocumentLanguage(effective)
    setChosenLanguage(next)
    setLanguageState(effective)
    void window.qubiq.settings.update({ language: next }).catch(() => undefined)
  }

  /** Empieza a crear: con un único juego se salta la elección de juego. */
  function startCreate(): void {
    setShowSettings(false)
    if (GAME_IDS.length > 1) {
      setCreating('game')
      return
    }
    setCreateGame(GAME_IDS[0]!)
    setCreating('choosing')
  }

  function onInstanceCreated(id: string): void {
    setCreating(null)
    setSelectedId(id)
    void refresh()
  }

  // Suscripción a los eventos del núcleo.
  useEffect(() => {
    const offLog = window.qubiq.on.log((id, line) => {
      setLogs((prev) => {
        const next = [...(prev[id] ?? []), line]
        if (next.length > MAX_LOG_LINES) next.splice(0, next.length - MAX_LOG_LINES)
        return { ...prev, [id]: next }
      })
    })

    const offStatus = window.qubiq.on.status((id, status) => {
      setInstances((prev) =>
        prev.map((i) => (i.manifest.id === id ? { ...i, status } : i))
      )
      // Un arranque correcto invalida el diagnóstico anterior.
      if (status === 'running') {
        setDiagnoses((prev) => {
          const next = { ...prev }
          delete next[id]
          return next
        })
      }
    })

    const offPlayers = window.qubiq.on.players((id, list, count) => {
      setPlayers((prev) => ({ ...prev, [id]: list }))
      setPlayerCounts((prev) => ({ ...prev, [id]: count }))
    })

    const offJoinCode = window.qubiq.on.joinCode((id, code) => {
      setJoinCodes((prev) => ({ ...prev, [id]: code }))
    })

    const offProgress = window.qubiq.on.progress((update) => setProgress(update))

    const offDiagnosis = window.qubiq.on.diagnosis((id, diagnosis) => {
      setDiagnoses((prev) => ({ ...prev, [id]: diagnosis }))
    })

    // Lo que ya tenía cada consola al abrir la ventana: un servidor que siguió
    // en marcha con la app cerrada trae sus líneas, y lo que pasó mientras
    // tanto se cuenta ahí. Sustituye a lo recibido hasta ahora, que ya va
    // dentro (el núcleo guarda cada línea antes de mandarla).
    void window.qubiq.instances
      .list()
      .then((list) =>
        Promise.all(
          list.map(async ({ manifest }) => {
            const lines = await window.qubiq.server.console(manifest.id)
            if (lines.length === 0) return
            setLogs((prev) => ({ ...prev, [manifest.id]: lines.slice(-MAX_LOG_LINES) }))
          })
        )
      )
      .catch(() => undefined)

    return () => {
      offLog()
      offStatus()
      offPlayers()
      offJoinCode()
      offProgress()
      offDiagnosis()
    }
  }, [])

  useEffect(() => {
    void window.qubiq.remoteLinks
      .state()
      .then(setLinks)
      .catch(() => undefined)
    return window.qubiq.on.remoteLinks(setLinks)
  }, [])

  // Una conexión quitada (o que ya no está) no deja la pantalla en blanco.
  useEffect(() => {
    if (remoteView && !links.links.some((link) => link.id === remoteView.link)) setRemoteView(null)
  }, [links, remoteView])

  /** Sale de lo que hubiera abierto de otro QubiQ (al ir a lo local). */
  function leaveRemote(): void {
    setRemoteView(null)
    setLinking(false)
    setLinkNotice(null)
  }

  // Refresco del contador de tiempo en marcha.
  useEffect(() => {
    const timer = setInterval(() => {
      setInstances((prev) =>
        prev.map((i) =>
          i.status === 'running' && i.uptimeSeconds !== null
            ? { ...i, uptimeSeconds: i.uptimeSeconds + 1 }
            : i
        )
      )
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const selected = instances.find((i) => i.manifest.id === selectedId) ?? null
  const openLink = remoteView ? (links.links.find((link) => link.id === remoteView.link) ?? null) : null
  const openRemoteServer =
    openLink && remoteView?.server ? (openLink.list?.servers.find((s) => s.id === remoteView.server) ?? null) : null
  /** Lo de este equipo se ve cuando no hay nada más encima. */
  const localView = !showSettings && creating === null && remoteView === null && !linking

  return (
    <div className="app" data-language={language}>
      <aside className="sidebar">
        <div className="brand">
          <h1>QubiQ Server Launcher</h1>
          <p>{appSubtitle()}</p>
        </div>

        <div className="instance-list">
          {instances.length === 0 && creating === null && (
            <p style={{ color: 'var(--muted)', fontSize: 12, padding: 12 }}>
              {t('app.noServersYet')}
            </p>
          )}
          {instances.map((instance) => (
            <div
              key={instance.manifest.id}
              className={`instance-item ${instance.manifest.id === selectedId && localView ? 'active' : ''}`}
              onClick={() => {
                setSelectedId(instance.manifest.id)
                setCreating(null)
                setShowSettings(false)
                leaveRemote()
              }}
            >
              <GameIcon game={instance.manifest.game} size={30} />
              <div className="text">
                <div className="name">{instance.manifest.name}</div>
                <div className="meta">
                  <span className={`dot ${instance.status}`} style={{ display: 'inline-block' }} />{' '}
                  {summaryLabel(instance.manifest)}
                </div>
              </div>
            </div>
          ))}

          {links.links.map((link) => (
            <RemoteLinkGroup
              key={link.id}
              link={link}
              open={remoteView?.link === link.id && !showSettings && creating === null ? remoteView : null}
              onOpen={(server) => {
                setCreating(null)
                setShowSettings(false)
                setLinking(false)
                setLinkNotice(null)
                setRemoteView({ link: link.id, server })
              }}
            />
          ))}
        </div>

        <div className="sidebar-footer">
          {update && (
            <div className="update-notice">
              <div className="update-notice-head">
                <strong>{t('update.available', { version: update.version })}</strong>
                <button
                  className="update-notice-close"
                  title={t('update.dismiss')}
                  aria-label={t('update.dismiss')}
                  onClick={() => dismissUpdate(update.version)}
                >
                  ×
                </button>
              </div>
              <p>{t('update.hint')}</p>
              <button onClick={() => void window.qubiq.system.openExternal(update.url).catch(() => undefined)}>
                {t('update.see')}
              </button>
            </div>
          )}
          <button className="primary" onClick={startCreate}>
            {t('app.createServer')}
          </button>
          <button
            className={`link-add-button ${linking && !showSettings && creating === null ? 'active' : ''}`}
            onClick={() => {
              setCreating(null)
              setShowSettings(false)
              setRemoteView(null)
              setLinkNotice(null)
              setLinking(true)
            }}
          >
            {t('link.add.button')}
          </button>

          <div className="mode-switch">
            <label htmlFor="ui-mode">{t('app.mode')}</label>
            <select
              id="ui-mode"
              value={mode}
              onChange={(e) => changeMode(e.target.value as UiMode)}
            >
              <option value="basic">{t('mode.basic')}</option>
              <option value="advanced">{t('mode.advanced')}</option>
            </select>
          </div>
          <p className="mode-hint">
            {mode === 'basic' ? t('app.modeHint.basic') : t('app.modeHint.advanced')}
          </p>

          <button
            className={`app-settings-button ${showSettings ? 'active' : ''}`}
            onClick={() => {
              setCreating(null)
              setShowSettings(true)
            }}
          >
            <span aria-hidden="true">⚙</span> {t('app.settings')}
          </button>
        </div>

        <div className="disclaimer">
          {disclaimerLines().map((line) => (
            <p key={line} style={{ margin: 0 }}>
              {line}
            </p>
          ))}
        </div>
      </aside>

      <main className="content">
        {showSettings && (
          <SettingsScreen
            mode={mode}
            onModeChange={changeMode}
            language={chosenLanguage}
            systemLanguage={systemLanguage}
            onLanguageChange={changeLanguage}
            checkUpdates={checkUpdates}
            onCheckUpdatesChange={(enabled) => void changeCheckUpdates(enabled)}
            update={update}
            onClose={() => setShowSettings(false)}
          />
        )}

        {!showSettings && loadError && (
          <div className="panel">
            <div className="alert error">
              <strong>{t('app.loadError')}</strong>
              <p>{loadError}</p>
            </div>
          </div>
        )}

        {!showSettings && creating !== null && (
          <>
            <div className="topbar">
              {creating !== 'game' && <GameIcon game={createGame} size={24} />}
              <h2>
                {GAME_IDS.length > 1 && creating !== 'game'
                  ? t('app.create.titleGame', { game: gameInfo(createGame).name })
                  : t('app.create.title')}
              </h2>
              {creating !== 'choosing' && creating !== 'game' && (
                <span className="status">
                  {creating === 'basic' ? t('app.create.modeBasic') : t('app.create.modeAdvanced')}
                </span>
              )}
              {creating !== 'choosing' && creating !== 'game' && (
                <button onClick={() => setCreating('choosing')}>{t('app.create.changeMode')}</button>
              )}
            </div>

            {creating === 'game' && (
              <GameChooser
                onCancel={() => setCreating(null)}
                onChoose={(game) => {
                  setCreateGame(game)
                  setCreating('choosing')
                }}
              />
            )}

            {creating === 'choosing' && (
              <ModeChooser
                current={mode}
                onCancel={() => setCreating(null)}
                onChoose={(chosen) => {
                  // La elección aquí también fija el modo de la app: es la
                  // preferencia que el usuario acaba de expresar, y así el
                  // panel del servidor recién creado le habla igual.
                  changeMode(chosen)
                  setCreating(chosen)
                }}
              />
            )}

            {creating === 'basic' && (() => {
              const Wizard = GAME_UI[createGame].BasicWizard
              return (
                <Wizard
                  progress={progress}
                  onCancel={() => setCreating(null)}
                  onCreated={onInstanceCreated}
                />
              )
            })()}

            {creating === 'advanced' && (() => {
              const Wizard = GAME_UI[createGame].AdvancedWizard
              return (
                <Wizard
                  progress={progress}
                  onCancel={() => setCreating(null)}
                  onCreated={onInstanceCreated}
                />
              )
            })()}
          </>
        )}

        {!showSettings && creating === null && linking && (
          <LinkWizard
            state={links}
            onCancel={() => setLinking(false)}
            onLinked={(id) => {
              setLinking(false)
              setRemoteView({ link: id, server: null })
            }}
          />
        )}

        {!showSettings && creating === null && !linking && linkNotice && (
          <div className="panel link-notice">
            <div className={`alert ${linkNotice.warn ? 'warn' : 'info'}`}>
              <p>{linkNotice.text}</p>
            </div>
          </div>
        )}

        {!showSettings && creating === null && openLink && remoteView?.server === null && (
          <RemoteLinkPanel
            key={openLink.id}
            link={openLink}
            onOpenServer={(server) => setRemoteView({ link: openLink.id, server })}
            onRemoved={(result) => {
              setRemoteView(null)
              setLinkNotice(
                result.notified
                  ? { text: t('link.remove.done', { host: openLink.host }), warn: false }
                  : {
                      text: t('link.remove.notNotified', { host: openLink.host, device: openLink.device }),
                      warn: true
                    }
              )
            }}
          />
        )}

        {!showSettings && creating === null && openLink && remoteView?.server && (
          openRemoteServer ? (
            <RemoteServerPanel
              key={`${openLink.id}/${openRemoteServer.id}`}
              link={openLink}
              server={openRemoteServer}
            />
          ) : (
            <div className="panel">
              <div className="alert warn">
                <p>{t('link.server.gone', { host: openLink.host })}</p>
              </div>
            </div>
          )
        )}

        {localView && selected && (
          <ServerPanel
            // Cambiar de servidor vuelve a su pantalla principal, en vez de
            // arrastrar la pestaña o la configuración que tenía abiertas el otro.
            key={selected.manifest.id}
            state={{
              ...selected,
              // El recuento llega por evento, igual que la lista de nombres.
              playerCount: playerCounts[selected.manifest.id] ?? selected.playerCount,
              // Y el código para entrar, que el juego genera en cada arranque.
              joinCode: joinCodes[selected.manifest.id] ?? selected.joinCode
            }}
            logs={logs[selected.manifest.id] ?? []}
            players={players[selected.manifest.id] ?? []}
            diagnosis={diagnoses[selected.manifest.id] ?? null}
            progress={progress?.instanceId === selected.manifest.id ? progress : null}
            mode={mode}
            onRefresh={() => void refresh()}
          />
        )}

        {localView && !linkNotice && !selected && !loadError && (
          <div className="empty">
            <div style={{ fontSize: 44 }}>🧊</div>
            <div>
              <strong style={{ display: 'block', marginBottom: 6, color: 'var(--text)' }}>
                {t('app.empty.title')}
              </strong>
              {t('app.empty.text')}
            </div>
            <button className="primary" onClick={startCreate}>
              {t('app.empty.button')}
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
