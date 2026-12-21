export type GeoPoint = { lat: number; lng: number }
export type LngLat = [number, number]
export type CircleFeature = {
  type: 'Feature'
  properties: Record<string, never>
  geometry: { type: 'Polygon'; coordinates: LngLat[][] }
}

export const DEFAULT_AREA_RADIUS = 400
export const MAP_STYLE_URL = 'https://tiles.openfreemap.org/styles/positron'

const EARTH_RADIUS_METERS = 6_371_000
const CIRCLE_STEPS = 64
const GOOGLE_MAPS_ZOOM = 16

const MY_MAPS_EMBED_URL =
  'https://www.google.com/maps/d/embed?mid=1s5ByJXLNdjd3S3EG40YgNi75s2F7Pw8&z=14'

const MAP_LANGUAGES = new Set(
  (
    'af am ar az be bg bn bs ca cs da de el en es et eu fa fi fil fr gl gu hi hr hu hy id is it iw ' +
    'ja ka kk km kn ko ky lo lt lv mk ml mn mr ms my ne nl no pa pl pt ro ru si sk sl sq sr sv sw ' +
    'ta te th tr uk ur uz vi zu'
  ).split(' '),
)

function mapLanguage(locale: string): string {
  const [language] = locale.toLowerCase().split('-')
  if (language === 'zh') return /^zh-(hant|tw|hk|mo)/i.test(locale) ? 'zh-TW' : 'zh-CN'
  if (language === 'he') return 'iw'
  if (language === 'nb' || language === 'nn') return 'no'
  return MAP_LANGUAGES.has(language) ? language : 'en'
}

export function myMapsEmbedUrl(locale = 'en'): string {
  return `${MY_MAPS_EMBED_URL}&hl=${mapLanguage(locale)}`
}

function offsetPoint(center: GeoPoint, distance: number, bearing: number): LngLat {
  const angular = distance / EARTH_RADIUS_METERS
  const lat1 = (center.lat * Math.PI) / 180
  const lng1 = (center.lng * Math.PI) / 180
  const lat2 = Math.asin(
    Math.sin(lat1) * Math.cos(angular) + Math.cos(lat1) * Math.sin(angular) * Math.cos(bearing),
  )
  const lng2 =
    lng1 +
    Math.atan2(
      Math.sin(bearing) * Math.sin(angular) * Math.cos(lat1),
      Math.cos(angular) - Math.sin(lat1) * Math.sin(lat2),
    )
  return [(lng2 * 180) / Math.PI, (lat2 * 180) / Math.PI]
}

export function circleFeature(center: GeoPoint, radiusMeters: number): CircleFeature {
  const ring = Array.from({ length: CIRCLE_STEPS + 1 }, (_, step) =>
    offsetPoint(center, radiusMeters, (2 * Math.PI * (step % CIRCLE_STEPS)) / CIRCLE_STEPS),
  )
  return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [ring] } }
}

export function circleBounds(feature: CircleFeature): [LngLat, LngLat] {
  const ring = feature.geometry.coordinates[0]
  const lngs = ring.map(([lng]) => lng)
  const lats = ring.map(([, lat]) => lat)
  return [
    [Math.min(...lngs), Math.min(...lats)],
    [Math.max(...lngs), Math.max(...lats)],
  ]
}

export function googleMapsAreaUrl(center: GeoPoint): string {
  const params = new URLSearchParams({
    api: '1',
    map_action: 'map',
    center: `${center.lat},${center.lng}`,
    zoom: String(GOOGLE_MAPS_ZOOM),
  })
  return `https://www.google.com/maps/@?${params}`
}
