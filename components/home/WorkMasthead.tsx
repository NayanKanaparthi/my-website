'use client'

import { useEffect, useRef } from 'react'

/**
 * "Made of the work": the cover's NAYAN, drawn as solid ink letters whose
 * insides are moving lines of real work (projects, numbers, titles). A soft
 * searchlight drifts across the letters; the pointer takes it over. Inside
 * the light the text brightens so it can be read.
 *
 * Plain DOM letters stay underneath as the no-JS and reduced-motion fallback.
 */
export default function WorkMasthead({ words, lines }: { words: string[]; lines: string[] }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const box = boxRef.current
    const canvas = canvasRef.current
    if (!box || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const css = getComputedStyle(box)
    // The cover face: next/font exposes the Archivo family through a CSS variable.
    const family =
      getComputedStyle(document.documentElement).getPropertyValue('--font-archivo').trim() ||
      getComputedStyle(document.body).getPropertyValue('--font-archivo').trim() ||
      'Archivo, system-ui, sans-serif'
    const ink = css.getPropertyValue('--ink').trim() || '#13182B'
    const tomato = css.getPropertyValue('--tomato').trim() || '#EC4A2C'
    const blush = css.getPropertyValue('--blush').trim() || '#FFE4DA'

    const mask = document.createElement('canvas')
    const mctx = mask.getContext('2d')!
    const layer = document.createElement('canvas')
    const lctx = layer.getContext('2d')!

    let w = 0
    let h = 0
    let dpr = 1
    let rowH = 13
    let rows: { y: number; speed: number; offset: number; text: string; width: number }[] = []
    let pointer: { x: number; y: number } | null = null
    let light = { x: 0, y: 0 }
    let raf = 0
    let visible = true
    const start = performance.now()
    let last = start

    const streamFont = (size: number) => `600 ${size}px ${family}`

    const build = () => {
      const rect = box.getBoundingClientRect()
      w = Math.max(1, Math.round(rect.width))
      h = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      for (const c of [canvas, mask, layer]) {
        c.width = Math.round(w * dpr)
        c.height = Math.round(h * dpr)
      }
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`

      // Letter mask: each line stretched to the full width, the lines sharing the height,
      // like a condensed cover face.
      mctx.setTransform(1, 0, 0, 1, 0, 0)
      mctx.clearRect(0, 0, mask.width, mask.height)
      mctx.fillStyle = '#000'
      const probe = 200
      const gap = words.length > 1 ? Math.max(6, h * 0.035) : 0
      const lineH = (h - gap * (words.length - 1)) / words.length
      words.forEach((word, i) => {
        mctx.setTransform(1, 0, 0, 1, 0, 0)
        mctx.font = `900 ${probe}px ${family}`
        const m = mctx.measureText(word)
        const ascent = m.actualBoundingBoxAscent || probe * 0.72
        const descent = m.actualBoundingBoxDescent || 0
        const left = m.actualBoundingBoxLeft || 0
        const glyphW = (m.actualBoundingBoxRight || m.width) + left
        const glyphH = ascent + descent
        const sx = (w * dpr) / glyphW
        const sy = (lineH * dpr) / glyphH
        const top = i * (lineH + gap) * dpr
        mctx.setTransform(sx, 0, 0, sy, left * sx, top + ascent * sy)
        mctx.fillText(word, 0, 0)
      })

      // Rows of work, alternating direction, at a size that keeps letters solid from afar.
      rowH = Math.max(10, Math.min(15, Math.round(h / 30)))
      lctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      lctx.font = streamFont(rowH - 1)
      const count = Math.ceil(h / rowH) + 1
      rows = Array.from({ length: count }, (_, i) => {
        const shuffled = [...lines.slice(i % lines.length), ...lines.slice(0, i % lines.length)]
        const t = `${shuffled.join('   /   ')}   /   `
        return {
          y: i * rowH,
          speed: (i % 2 === 0 ? -1 : 1) * (14 + ((i * 37) % 23)),
          offset: (i * 131) % 600,
          text: t,
          width: lctx.measureText(t).width,
        }
      })
      light = { x: w * 0.3, y: h * 0.5 }
    }

    const drawRows = (c: CanvasRenderingContext2D, t: number, color: string, size: number) => {
      c.fillStyle = color
      c.font = streamFont(size)
      c.textBaseline = 'top'
      for (const r of rows) {
        const shift = ((r.offset + r.speed * t) % r.width + r.width) % r.width
        let x = -shift
        while (x < w) {
          c.fillText(r.text, x, r.y + 1)
          x += r.width
        }
      }
    }

    const frame = (now: number) => {
      const t = reduce ? 0 : (now - start) / 1000
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now

      // Searchlight: follows the pointer, otherwise drifts on a slow figure eight.
      const target = pointer ?? {
        x: w * (0.5 + 0.38 * Math.sin(t * 0.23)),
        y: h * (0.5 + 0.3 * Math.sin(t * 0.41)),
      }
      const ease = reduce ? 1 : 1 - Math.pow(0.001, dt)
      light.x += (target.x - light.x) * ease
      light.y += (target.y - light.y) * ease
      const radius = Math.max(70, Math.min(150, h * 0.32))

      // Lit layer: the same rows in blush on ink, faded out at the edge of the light.
      lctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      lctx.globalCompositeOperation = 'source-over'
      lctx.clearRect(0, 0, w, h)
      lctx.fillStyle = ink
      lctx.fillRect(light.x - radius, light.y - radius, radius * 2, radius * 2)
      drawRows(lctx, t, blush, rowH - 1)
      const g = lctx.createRadialGradient(light.x, light.y, 0, light.x, light.y, radius)
      g.addColorStop(0, 'rgba(0,0,0,1)')
      g.addColorStop(0.55, 'rgba(0,0,0,0.9)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      lctx.globalCompositeOperation = 'destination-in'
      lctx.fillStyle = g
      lctx.fillRect(0, 0, w, h)
      lctx.globalCompositeOperation = 'source-over'

      // Unlit letters: solid ink with the work running through them, then the light, then the letter cut.
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = ink
      ctx.fillRect(0, 0, w, h)
      ctx.globalAlpha = 0.42
      drawRows(ctx, t, tomato, rowH - 1)
      ctx.globalAlpha = 1
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.drawImage(layer, 0, 0)
      ctx.globalCompositeOperation = 'destination-in'
      ctx.drawImage(mask, 0, 0)
      ctx.globalCompositeOperation = 'source-over'

      if (!reduce && visible) raf = requestAnimationFrame(frame)
    }

    const startLoop = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      pointer = x >= -40 && y >= -40 && x <= r.width + 40 && y <= r.height + 40 ? { x, y } : null
    }
    const onLeave = () => {
      pointer = null
    }

    let resizeTimer: ReturnType<typeof setTimeout>
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        build()
        startLoop()
      }, 100)
    }

    // The cover is a flex layout, so the box can change size without a window resize.
    const ro = new ResizeObserver(onResize)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !reduce) startLoop()
    })

    const ready = document.fonts?.load ? document.fonts.load(`900 100px ${family}`) : Promise.resolve()
    ready
      .catch(() => undefined)
      .then(() => {
        build()
        box.dataset.ready = 'true'
        startLoop()
        io.observe(box)
        ro.observe(box)
        window.addEventListener('pointermove', onMove, { passive: true })
        document.addEventListener('pointerleave', onLeave)
        window.addEventListener('resize', onResize)
      })

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('resize', onResize)
    }
  }, [words, lines])

  return (
    <div ref={boxRef} className="work-masthead" role="img" aria-label={words.join(' ')}>
      <div className="work-masthead-fallback">
        {words.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  )
}
