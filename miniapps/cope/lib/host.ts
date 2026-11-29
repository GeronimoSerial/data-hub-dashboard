export const COPE_HOST = 'cope.sistemas.mec.gob.ar'
export const COPE_URL = `https://${COPE_HOST}`
/** Internal route that renders the landing; the cope host serves it at `/`. */
export const COPE_RUTA = '/plancope'
/** Public asset prefix (screenshots under `public/cope/`). */
export const COPE_ASSETS = '/cope/'

/** Exact match on the direct Host header: case-insensitive, port and trailing dot ignored. */
export function esHostCope(host: string | null) {
  if (!host || !/^[a-z0-9.-]+(?::\d+)?$/i.test(host.trim())) return false
  return host.trim().toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '') === COPE_HOST
}
