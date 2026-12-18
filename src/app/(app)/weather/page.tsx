'use client'

import { useState, useMemo } from 'react'
import { Thermometer, Droplets, Wind, RefreshCw, AlertTriangle, CloudRain, Siren } from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'
import { AP_DISTRICT_NAMES, findDistrict } from '@/lib/ap-data'
import { staticWeather } from '@/lib/static-data'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'

export default function WeatherPage() {
  const userDistrict = useAuthStore((s) => s.user?.district)
  const [district, setDistrict] = useState(findDistrict(userDistrict)?.name ?? 'Guntur')
  const weather = useMemo(() => staticWeather(district), [district])
  const loading = false
  const error: string | null = null
  const loadWeather = (_d: string) => { void _d }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">Weather &amp; Crop Alerts</h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">Live forecast for Andhra Pradesh districts.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="input-ae w-56" value={district} onChange={(e) => setDistrict(e.target.value)} aria-label="District">
            {AP_DISTRICT_NAMES.map((d) => <option key={d}>{d}</option>)}
          </select>
          <button onClick={() => loadWeather(district)} className="btn-secondary !p-3" aria-label="Refresh weather"><RefreshCw size={16} className={loading ? 'animate-spin' : ''} /></button>
        </div>
      </div>

      {error && (
        <div className="alert-red p-4 rounded-xl text-sm flex items-center gap-3"><AlertTriangle size={16} />{error} <button onClick={() => loadWeather(district)} className="underline ml-auto">Retry</button></div>
      )}
      {loading && !weather && <div className="skeleton h-40" />}

      {weather && (
        <>
          {weather.alerts.length > 0 && (
            <div className="space-y-2">
              {weather.alerts.map((a, i) => (
                <div key={i} className={`p-3.5 rounded-xl text-sm flex items-start gap-3 ${a.level === 'danger' ? 'alert-red' : 'border border-gold-500/40 bg-gold-500/10 text-gold-800 dark:text-gold-200'}`}>
                  <Siren size={16} className="shrink-0 mt-0.5" />{a.text}
                </div>
              ))}
            </div>
          )}

          <div className="card-ae grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div>
              <div className="text-xs font-semibold text-brand-700 dark:text-brand-300">{weather.location}</div>
              <div className="text-5xl font-display font-bold text-[var(--text-primary)] mt-1">{weather.temperature}&deg;C</div>
              <div className="text-sm text-[var(--text-muted)] mt-1">{weather.description}</div>
            </div>
            <div className="flex items-center gap-3"><Thermometer className="text-gold-500" size={24} /><div><div className="text-xs text-[var(--text-muted)]">Feels like</div><div className="font-bold">{weather.feelsLike}&deg;C</div></div></div>
            <div className="flex items-center gap-3"><Droplets className="text-brand-600" size={24} /><div><div className="text-xs text-[var(--text-muted)]">Humidity</div><div className="font-bold">{weather.humidity}%</div></div></div>
            <div className="flex items-center gap-3"><Wind className="text-brand-500" size={24} /><div><div className="text-xs text-[var(--text-muted)]">Wind</div><div className="font-bold">{weather.windSpeed} km/h</div></div></div>
          </div>

          <div className="card-ae">
            <h2 className="text-lg font-bold mb-4">7-Day Forecast</h2>
            <Stagger className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3" gap={0.05}>
              {weather.forecast.map((day) => (
                <StaggerItem key={day.date}>
                  <div className="p-3 rounded-xl glass text-center h-full">
                    <div className="font-bold text-sm">{day.date}</div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-1 min-h-8">{day.description}</div>
                    <div className="mt-2 text-sm font-semibold text-brand-700 dark:text-brand-300">{day.tempMax}&deg; / {day.tempMin}&deg;</div>
                    <div className="mt-1 text-[11px] text-gold-700 dark:text-gold-300 flex items-center justify-center gap-1"><CloudRain size={11} />{day.rainChance}% &middot; {day.rainMm} mm</div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <p className="text-xs text-[var(--text-muted)]">Source: {weather.source} &bull; Updated {new Date(weather.updatedAt).toLocaleString('en-IN')}. Forecasts can change - check before spraying or irrigating.</p>
        </>
      )}
    </div>
  )
}
