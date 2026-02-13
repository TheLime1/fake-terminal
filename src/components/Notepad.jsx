import { useState, useRef, useEffect } from 'react'
import { Minus, Square, X } from 'lucide-react'
import useStore from '../store'

const MIN_WIDTH = 320
const MIN_HEIGHT = 180
const HANDLE_SIZE = 6

export default function Notepad() {
    const isNotepadOpen = useStore((s) => s.isNotepadOpen)
    const closeNotepad = useStore((s) => s.closeNotepad)

    const [position, setPosition] = useState({ x: 200, y: 100 })
    const [size, setSize] = useState({ width: 520, height: 340 })
    const [isDragging, setIsDragging] = useState(false)
    const [isResizing, setIsResizing] = useState(false)
    const [resizeDir, setResizeDir] = useState(null)
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
    const resizeStart = useRef({ mouseX: 0, mouseY: 0, x: 0, y: 0, w: 0, h: 0 })

    // ── Drag ─────────────────────────────────────
    const handleMouseDown = (e) => {
        if (e.target.closest('button')) return
        setIsDragging(true)
        setDragOffset({ x: e.clientX - position.x, y: e.clientY - position.y })
    }

    useEffect(() => {
        if (!isDragging) return
        const onMove = (e) => setPosition({ x: e.clientX - dragOffset.x, y: e.clientY - dragOffset.y })
        const onUp = () => setIsDragging(false)
        window.addEventListener('mousemove', onMove)
        window.addEventListener('mouseup', onUp)
        return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
    }, [isDragging, dragOffset])

    // ── Resize ───────────────────────────────────
    const startResize = (dir) => (e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsResizing(true)
        setResizeDir(dir)
        resizeStart.current = { mouseX: e.clientX, mouseY: e.clientY, x: position.x, y: position.y, w: size.width, h: size.height }
    }

    useEffect(() => {
        if (!isResizing || !resizeDir) return
        const onMove = (e) => {
            const dx = e.clientX - resizeStart.current.mouseX
            const dy = e.clientY - resizeStart.current.mouseY
            const s = resizeStart.current
            let newX = s.x, newY = s.y, newW = s.w, newH = s.h

            if (resizeDir.includes('e')) newW = Math.max(MIN_WIDTH, s.w + dx)
            if (resizeDir.includes('s')) newH = Math.max(MIN_HEIGHT, s.h + dy)
            if (resizeDir.includes('w')) { newW = Math.max(MIN_WIDTH, s.w - dx); newX = s.x + s.w - newW }
            if (resizeDir.includes('n')) { newH = Math.max(MIN_HEIGHT, s.h - dy); newY = s.y + s.h - newH }

            setPosition({ x: newX, y: newY })
            setSize({ width: newW, height: newH })
        }
        const onUp = () => { setIsResizing(false); setResizeDir(null) }
        window.addEventListener('mousemove', onMove)
        window.addEventListener('mouseup', onUp)
        return () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
    }, [isResizing, resizeDir])

    if (!isNotepadOpen) return null

    const resizeHandles = [
        { dir: 'n', style: { top: 0, left: HANDLE_SIZE, right: HANDLE_SIZE, height: HANDLE_SIZE, cursor: 'n-resize' } },
        { dir: 's', style: { bottom: 0, left: HANDLE_SIZE, right: HANDLE_SIZE, height: HANDLE_SIZE, cursor: 's-resize' } },
        { dir: 'w', style: { left: 0, top: HANDLE_SIZE, bottom: HANDLE_SIZE, width: HANDLE_SIZE, cursor: 'w-resize' } },
        { dir: 'e', style: { right: 0, top: HANDLE_SIZE, bottom: HANDLE_SIZE, width: HANDLE_SIZE, cursor: 'e-resize' } },
        { dir: 'nw', style: { top: 0, left: 0, width: HANDLE_SIZE, height: HANDLE_SIZE, cursor: 'nw-resize' } },
        { dir: 'ne', style: { top: 0, right: 0, width: HANDLE_SIZE, height: HANDLE_SIZE, cursor: 'ne-resize' } },
        { dir: 'sw', style: { bottom: 0, left: 0, width: HANDLE_SIZE, height: HANDLE_SIZE, cursor: 'sw-resize' } },
        { dir: 'se', style: { bottom: 0, right: 0, width: HANDLE_SIZE, height: HANDLE_SIZE, cursor: 'se-resize' } },
    ]

    return (
        <div
            className="absolute z-40 flex flex-col shadow-2xl"
            style={{
                left: position.x,
                top: position.y,
                width: size.width,
                height: size.height,
                borderRadius: '8px 8px 4px 4px',
                overflow: 'hidden',
                border: '1px solid #3c3c3c',
            }}
        >
            {/* Resize handles */}
            {resizeHandles.map((h) => (
                <div key={h.dir} className="absolute z-50" style={{ ...h.style, position: 'absolute' }} onMouseDown={startResize(h.dir)} />
            ))}

            {/* Title bar — XFCE Mousepad style */}
            <div
                className="h-[30px] flex items-center justify-between px-2 shrink-0 cursor-move select-none"
                style={{ background: '#2b2b2e', borderBottom: '1px solid #3c3c3c' }}
                onMouseDown={handleMouseDown}
            >
                <div className="flex items-center gap-2">
                    <span className="text-[12px] text-[#e0e0e0]" style={{ fontFamily: "'Noto Sans', 'DejaVu Sans', sans-serif" }}>
                        Tutorial — Mousepad
                    </span>
                </div>
                <div className="flex items-center gap-1">
                    <button
                        className="w-[22px] h-[22px] flex items-center justify-center rounded hover:bg-white/10 transition-colors"
                        style={{ color: '#a0a0a0' }}
                    >
                        <Minus size={12} />
                    </button>
                    <button
                        className="w-[22px] h-[22px] flex items-center justify-center rounded hover:bg-white/10 transition-colors"
                        style={{ color: '#a0a0a0' }}
                    >
                        <Square size={10} />
                    </button>
                    <button
                        onClick={closeNotepad}
                        className="w-[22px] h-[22px] flex items-center justify-center rounded hover:bg-red-500/80 transition-colors"
                        style={{ color: '#a0a0a0' }}
                    >
                        <X size={12} />
                    </button>
                </div>
            </div>

            {/* Menu bar */}
            <div
                className="h-[24px] flex items-center px-2 gap-3 shrink-0 text-[11px] select-none"
                style={{ background: '#232326', color: '#a0a0a0', borderBottom: '1px solid #3c3c3c', fontFamily: "'Noto Sans', 'DejaVu Sans', sans-serif" }}
            >
                <span className="hover:text-white cursor-default">File</span>
                <span className="hover:text-white cursor-default">Edit</span>
                <span className="hover:text-white cursor-default">Search</span>
                <span className="hover:text-white cursor-default">View</span>
                <span className="hover:text-white cursor-default">Document</span>
                <span className="hover:text-white cursor-default">Help</span>
            </div>

            {/* Content area */}
            <div
                className="flex-1 overflow-auto p-4"
                style={{
                    background: '#1e1e20',
                    color: '#d4d4d4',
                    fontFamily: "'Noto Sans Mono', 'DejaVu Sans Mono', 'Liberation Mono', monospace",
                    fontSize: '13px',
                    lineHeight: '1.7',
                }}
            >
                <p style={{ color: '#4fc3f7', fontWeight: 'bold', fontSize: '15px', marginBottom: '12px' }}>
                    👋 Welcome!
                </p>
                <p style={{ marginBottom: '8px' }}>
                    Press <span style={{ color: '#ff9800', fontWeight: 'bold' }}>Ctrl + Shift + G</span> to open <span style={{ color: '#4ade80', fontWeight: 'bold' }}>GOD MODE PANEL</span>
                </p>
                <p style={{ marginBottom: '8px' }}>
                    Follow us & try our student dashboard:{' '}
                    <a 
                        href="https://portal.espritads.site" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ color: '#60a5fa', textDecoration: 'underline', cursor: 'pointer' }}
                    >
                        portal.espritads.site
                    </a>
                </p>
                <p style={{ marginBottom: '8px', color: '#a0a0a0' }}>
                    Close this window when you feel ready :)
                </p>
                <p style={{ color: '#a0a0a0', marginTop: '16px', fontSize: '11px' }}>
                    You can still find me on the desktop — just double-click <span style={{ color: '#d4d4d4' }}>&quot;Tutorial&quot;</span>
                </p>
            </div>

            {/* Status bar */}
            <div
                className="h-[20px] flex items-center px-2 shrink-0 text-[10px] select-none"
                style={{ background: '#232326', color: '#666', borderTop: '1px solid #3c3c3c', fontFamily: "'Noto Sans', 'DejaVu Sans', sans-serif" }}
            >
                <span>Ln 1, Col 1</span>
                <span className="ml-auto">UTF-8</span>
            </div>
        </div>
    )
}
