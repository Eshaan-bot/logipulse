/**
 * Google Map View — visualises optimised routes on a Google Map.
 *
 * When VITE_GOOGLE_MAPS_API_KEY is set:
 *   - Uses @googlemaps/react-wrapper to embed a live map
 *   - Renders origin/destination markers and the polyline
 *
 * When key is absent:
 *   - Renders a styled placeholder with route cards
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare const google: any

import { useEffect, useRef } from 'react'
import { Wrapper, Status } from '@googlemaps/react-wrapper'
import type { RouteOption } from '../../types/logisticsTypes'
import DpiBadge from './DpiBadge'

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined

// ── Props ────────────────────────────────────────────────────────────────────

interface GoogleMapViewProps {
  origin:       string
  destination:  string
  routes:       RouteOption[]
  embedUrl?:    string
  directionsRoutes?: unknown[]
  className?:   string
}

// ── Render (map or fallback) ──────────────────────────────────────────────────

export default function GoogleMapView({
  origin,
  destination,
  routes,
  embedUrl,
  className = '',
}: GoogleMapViewProps) {
  const recommended = routes.find((r) => r.recommended) ?? routes[0]

  // ── Option A: embed URL from backend ─────────────────────────────────────
  if (embedUrl) {
    return (
      <div className={`rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm ${className}`}>
        <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white text-sm">Route Map</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">{origin} → {destination}</p>
          </div>
          {recommended && (
            <DpiBadge dpi={recommended.dpi} label={recommended.dpi < 30 ? 'low' : recommended.dpi < 60 ? 'medium' : recommended.dpi < 80 ? 'high' : 'critical'} size="sm" />
          )}
        </div>
        <iframe
          title="Google Maps Route"
          src={embedUrl}
          width="100%"
          height="340"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    )
  }

  // ── Option B: @googlemaps/react-wrapper ──────────────────────────────────
  if (MAPS_API_KEY) {
    return (
      <div className={`rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm ${className}`}>
        <Wrapper apiKey={MAPS_API_KEY} render={(status: Status) => {
          if (status === Status.LOADING) {
            return <div className="h-80 flex items-center justify-center text-gray-400 bg-gray-50 dark:bg-gray-900">Loading map...</div>
          }
          if (status === Status.FAILURE) {
            return <div className="h-80 flex items-center justify-center text-red-400 bg-gray-50 dark:bg-gray-900">Map failed to load.</div>
          }
          return <div className="h-80 flex items-center justify-center text-gray-400">Initialising...</div>
        }}>
          <LiveMap origin={origin} destination={destination} />
        </Wrapper>
      </div>
    )
  }

  // ── Option C: static fallback cards ──────────────────────────────────────
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm ${className}`}>
      <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white">Optimised Routes</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">{origin} → {destination}</p>
          </div>
          <span className="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-full">
            Set VITE_GOOGLE_MAPS_API_KEY for live map
          </span>
        </div>
      </div>

      {/* Route cards */}
      <div className="p-4 space-y-3">
        {routes.map((route) => (
          <RouteCard key={route.id} route={route} />
        ))}
      </div>
    </div>
  )
}

// ── Live Google Maps component ────────────────────────────────────────────────

interface LiveMapProps {
  origin:      string
  destination: string
}

function LiveMap({ origin, destination }: LiveMapProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current || typeof google === 'undefined') return
    const map = new google.maps.Map(ref.current, {
      zoom: 8,
      mapTypeId: 'roadmap',
      styles: [{ featureType: 'poi', stylers: [{ visibility: 'off' }] }],
    })

    const directionsService  = new google.maps.DirectionsService()
    const directionsRenderer = new google.maps.DirectionsRenderer({
      suppressMarkers:      false,
      polylineOptions:      { strokeColor: '#3b82f6', strokeWeight: 4 },
    })
    directionsRenderer.setMap(map)

    directionsService.route({
      origin,
      destination,
      travelMode: google.maps.TravelMode.DRIVING,
    }, (result: any, status: any) => {
      if (status === 'OK' && result) {
        directionsRenderer.setDirections(result)
      }
    })
  }, [origin, destination])

  return <div ref={ref} style={{ height: 340, width: '100%' }} />
}

// ── Route Card (fallback) ────────────────────────────────────────────────────

function RouteCard({ route }: { route: RouteOption }) {
  const label = route.dpi < 30 ? 'low' : route.dpi < 60 ? 'medium' : route.dpi < 80 ? 'high' : 'critical'
  return (
    <div className={`rounded-xl border p-4 transition-colors ${
      route.recommended
        ? 'border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/20'
        : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/40'
    }`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400">#{route.rank}</span>
          <span className="font-semibold text-gray-900 dark:text-white text-sm">{route.name}</span>
          {route.recommended && (
            <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">Recommended</span>
          )}
        </div>
        <DpiBadge dpi={route.dpi} label={label} size="sm" />
      </div>
      <div className="flex gap-4 text-xs text-gray-600 dark:text-gray-400">
        <span>📍 {route.distanceKm != null ? route.distanceKm.toFixed(0) : '–'} km</span>
        <span>⏱ {route.etaMinutes ?? '–'} min</span>
        <span>⚡ {route.efficiency != null ? route.efficiency.toFixed(0) : '–'}% eff.</span>
        <span className="text-gray-400 dark:text-gray-500 capitalize italic">{route.algoUsed ?? ''}</span>
      </div>
      {route.reasoning && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 italic">{route.reasoning}</p>
      )}
    </div>
  )
}
