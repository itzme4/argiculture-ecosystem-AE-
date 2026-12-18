'use client'

import { memo, useEffect, useRef, useState } from 'react'
import './paddy.css'
import { detectWebGL } from '@/components/3d/ThreeCanvas'

type Status = 'loading' | 'ready' | 'nowebgl' | 'error'

/**
 * Control panels. Static on purpose: the simulation engine owns these elements after mount
 * (it toggles classes, text and display), so React must never re-render them.
 */
const Panels = memo(function Panels() {
  return (
    <>
      <div className="p" id="top">
        <b>Covered paddy field</b>
        <div id="hud" />
        <small>Drag to rotate, pinch or scroll to zoom</small>
        <div id="an" style={{ marginTop: 4, fontSize: 12 }} />
      </div>
      <div className="p" id="sens" style={{ display: 'none' }}>
        <div id="sdata" />
        <div className="r">
          <button id="bI">AI auto</button>
          <button id="bJ">AI JSON</button>
          <button id="bV">CSV log</button>
        </div>
        <textarea id="ajson" readOnly style={{ display: 'none' }} />
      </div>
      <div className="p" id="bom" style={{ display: 'none' }}>
        <b>Spraying drone parts (10 L hexacopter, model scaled x1.8)</b>
        <br />Frame: EFT E610P class, 25 kg take-off, 10 L tank
        <br />Motor + ESC: 6x Hobbywing XRotor X6 180KV combo (70 mm stator, 12S, up to 12 kg thrust per axis, IPX7)
        <br />Propellers: 23x8 in carbon (2388)
        <br />Flight controller: JIYI K++ V2 with GPS (alternatives: Pixhawk 2.4.8 or Cube Orange)
        <br />Terrain-following radar and water-flow sensor
        <br />Battery: 12S LiPo
        <br />Pump: 12 to 14 L/min diaphragm (or brushless 48 V) with 100-mesh filter
        <br />Nozzles: 4 full-cone (DJI T10 uses XR11001VS, 1.8 L/min)
        <br />Tank: 10 L
        <br />
        <br /><b>Rough prices (India, Zbotic guide)</b>
        <br />Frame 18k to 55k, motors 40k to 60k, ESCs 20k to 30k, controller 15k to 40k, tank 3.5k to 7k, pump 2.5k to 5k (INR). Other parts not priced.
        <br />
        <br /><b>Rules</b>
        <br />UIN registration, DGCA Remote Pilot Certificate and the agriculture ministry pesticide-spraying SOP apply. The drone stays grounded in rain or cyclone mode.
      </div>
      <div className="p" id="bot">
        <div className="r">
          <button id="bC">Rain cover</button>
          <button id="bR">Rain</button>
          <button id="bU">Auto sensor</button>
          <button id="bG">Gates</button>
          <button id="bT" className="on">Tractor</button>
          <button id="bH">Harvester</button>
          <button id="bD">Spray drone</button>
          <button id="bN">Night</button>
          <button id="bS2">Sensors</button>
          <button id="bP">Drone parts</button>
          <button id="bX">Underground</button>
          <button id="bW">Wind</button>
          <button id="bS">Steel shield</button>
          <button id="bY">Cyclone</button>
        </div>
        <div className="r">
          <button id="v0">Orbit view</button>
          <button id="v1">Top view</button>
          <button id="v2">Inside</button>
          <button id="bZoomOut" aria-label="Zoom out">- Zoom out</button>
          <button id="bZoomIn" aria-label="Zoom in">+ Zoom in</button>
        </div>
        <div className="r">
          <label>Cover <input type="range" id="sc" min={0} max={100} defaultValue={0} /></label>
          <label>Time <input type="range" id="st" min={0} max={100} defaultValue={35} /></label>
        </div>
        <div className="r">
          <label>Wind <input type="range" id="sw" min={60} max={260} defaultValue={150} /><span id="sv">150</span> km/h</label>
          <button id="bA">Analyse strength</button>
        </div>
      </div>
    </>
  )
})

function pickQuality(): 'low' | 'high' {
  const nav = navigator as Navigator & { deviceMemory?: number }
  const coarse = window.matchMedia?.('(pointer: coarse)').matches
  const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4
  return coarse || weak ? 'low' : 'high'
}

export default function PaddyField3D({ embed = false }: { embed?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<Status>('loading')

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (!detectWebGL()) {
      setStatus('nowebgl')
      return
    }
    let cancelled = false
    let dispose: (() => void) | undefined
    // three.js + cannon-es are downloaded only when this page opens (separate chunk).
    import('./paddyEngine')
      .then(({ createPaddyField }) => {
        if (cancelled) return
        dispose = createPaddyField(root, { quality: pickQuality(), embed })
        setStatus('ready')
      })
      .catch((err) => {
        console.error('[paddy-field]', err instanceof Error ? err.message : err)
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [embed])

  return (
    <div className={`pf-root${embed ? ' pf-embed' : ''}`} ref={rootRef}>
      <div className="pf-host" data-host />
      <Panels />
      {status !== 'ready' && (
        <div className="pf-status" role="status">
          {status === 'loading' && <span>Loading the 3D paddy field...</span>}
          {status === 'nowebgl' && <span>This device or browser has WebGL turned off, so the 3D simulation cannot run. Try another browser.</span>}
          {status === 'error' && <span>The 3D simulation could not start. Please reload the page.</span>}
        </div>
      )}
    </div>
  )
}
