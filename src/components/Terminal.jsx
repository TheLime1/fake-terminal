import { useState, useRef, useEffect, useCallback } from 'react'
import { Minus, Square, X } from 'lucide-react'
import useStore from '../store'

// Colorize a command string: first word = blue (regular), flags = cyan, args = bold white
function colorizeCommand(text) {
    if (!text) return null
    const tokens = text.split(/\s+/)
    return tokens.map((token, i) => {
        if (i === 0) {
            // Command name — blue (regular weight)
            return <span key={i} style={{ color: '#2979FF' }}>{token} </span>
        }
        if (token.startsWith('-')) {
            // Flag — cyan
            return <span key={i} style={{ color: '#00E5FF' }}>{token} </span>
        }
        // Argument / filename — bold white
        return <span key={i} className="font-bold" style={{ color: '#FFFFFF' }}>{token} </span>
    })
}

const MIN_WIDTH = 360
const MIN_HEIGHT = 200
const HANDLE_SIZE = 6

export default function Terminal() {
    const [input, setInput] = useState('')
    const [position, setPosition] = useState({ x: 80, y: 60 })
    const [size, setSize] = useState({ width: 720, height: 460 })
    const [isDragging, setIsDragging] = useState(false)
    const [isResizing, setIsResizing] = useState(false)
    const [resizeDir, setResizeDir] = useState(null)
    const [isMaximized, setIsMaximized] = useState(false)
    const [isMinimized, setIsMinimized] = useState(false)
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
    const [preMaxPos, setPreMaxPos] = useState({ x: 80, y: 60 })
    const [preMaxSize, setPreMaxSize] = useState({ width: 720, height: 460 })
    const resizeStart = useRef({ mouseX: 0, mouseY: 0, x: 0, y: 0, w: 0, h: 0 })

    const terminalHistory = useStore((s) => s.terminalHistory)
    const addToHistory = useStore((s) => s.addToHistory)
    const clearHistory = useStore((s) => s.clearHistory)
    const executeCommand = useStore((s) => s.executeCommand)
    const username = useStore((s) => s.username)
    const hostname = useStore((s) => s.hostname)

    const inputRef = useRef(null)
    const scrollRef = useRef(null)

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [terminalHistory])

    // Focus input on click
    const handleTerminalClick = () => {
        inputRef.current?.focus()
    }

    // Handle command submission
    const handleSubmit = (e) => {
        e.preventDefault()
        const trimmed = input.trim()
        if (!trimmed) {
            addToHistory({ type: 'prompt', text: '' })
            setInput('')
            return
        }

        addToHistory({ type: 'prompt', text: trimmed })

        const result = executeCommand(trimmed)
        if (result.type === 'clear') {
            clearHistory()
        } else {
            addToHistory({ type: result.type, text: result.output })
        }

        setInput('')
    }

    // ── Dragging logic ──
    const handleMouseDown = (e) => {
        if (isMaximized) return
        setIsDragging(true)
        setDragOffset({
            x: e.clientX - position.x,
            y: e.clientY - position.y,
        })
    }

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isDragging) return
            setPosition({
                x: e.clientX - dragOffset.x,
                y: e.clientY - dragOffset.y,
            })
        }
        const handleMouseUp = () => setIsDragging(false)

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove)
            window.addEventListener('mouseup', handleMouseUp)
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('mouseup', handleMouseUp)
        }
    }, [isDragging, dragOffset])

    // ── Resize logic ──
    const handleResizeStart = useCallback((dir) => (e) => {
        if (isMaximized) return
        e.preventDefault()
        e.stopPropagation()
        setIsResizing(true)
        setResizeDir(dir)
        resizeStart.current = {
            mouseX: e.clientX,
            mouseY: e.clientY,
            x: position.x,
            y: position.y,
            w: size.width,
            h: size.height,
        }
    }, [isMaximized, position, size])

    useEffect(() => {
        if (!isResizing || !resizeDir) return

        const handleMouseMove = (e) => {
            const { mouseX, mouseY, x, y, w, h } = resizeStart.current
            const dx = e.clientX - mouseX
            const dy = e.clientY - mouseY

            let newX = x, newY = y, newW = w, newH = h

            // Horizontal
            if (resizeDir.includes('e')) {
                newW = Math.max(MIN_WIDTH, w + dx)
            }
            if (resizeDir.includes('w')) {
                const proposedW = w - dx
                if (proposedW >= MIN_WIDTH) {
                    newW = proposedW
                    newX = x + dx
                } else {
                    newW = MIN_WIDTH
                    newX = x + (w - MIN_WIDTH)
                }
            }

            // Vertical
            if (resizeDir.includes('s')) {
                newH = Math.max(MIN_HEIGHT, h + dy)
            }
            if (resizeDir.includes('n')) {
                const proposedH = h - dy
                if (proposedH >= MIN_HEIGHT) {
                    newH = proposedH
                    newY = y + dy
                } else {
                    newH = MIN_HEIGHT
                    newY = y + (h - MIN_HEIGHT)
                }
            }

            setSize({ width: newW, height: newH })
            setPosition({ x: newX, y: newY })
        }

        const handleMouseUp = () => {
            setIsResizing(false)
            setResizeDir(null)
        }

        window.addEventListener('mousemove', handleMouseMove)
        window.addEventListener('mouseup', handleMouseUp)
        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('mouseup', handleMouseUp)
        }
    }, [isResizing, resizeDir])

    const handleMaximize = () => {
        if (!isMaximized) {
            setPreMaxPos(position)
            setPreMaxSize(size)
            setPosition({ x: 0, y: 28 })
            setIsMaximized(true)
        } else {
            setPosition(preMaxPos)
            setSize(preMaxSize)
            setIsMaximized(false)
        }
    }

    if (isMinimized) return null

    const termStyle = isMaximized
        ? { left: 0, top: 28, width: '100vw', height: 'calc(100vh - 28px)' }
        : { left: position.x, top: position.y, width: size.width, height: size.height }

    // Resize handle styles
    const handleBase = { position: 'absolute', zIndex: 10 }
    const handles = [
        // Edges
        { dir: 'n', style: { ...handleBase, top: 0, left: HANDLE_SIZE, right: HANDLE_SIZE, height: HANDLE_SIZE, cursor: 'ns-resize' } },
        { dir: 's', style: { ...handleBase, bottom: 0, left: HANDLE_SIZE, right: HANDLE_SIZE, height: HANDLE_SIZE, cursor: 'ns-resize' } },
        { dir: 'w', style: { ...handleBase, left: 0, top: HANDLE_SIZE, bottom: HANDLE_SIZE, width: HANDLE_SIZE, cursor: 'ew-resize' } },
        { dir: 'e', style: { ...handleBase, right: 0, top: HANDLE_SIZE, bottom: HANDLE_SIZE, width: HANDLE_SIZE, cursor: 'ew-resize' } },
        // Corners
        { dir: 'nw', style: { ...handleBase, top: 0, left: 0, width: HANDLE_SIZE * 2, height: HANDLE_SIZE * 2, cursor: 'nwse-resize' } },
        { dir: 'ne', style: { ...handleBase, top: 0, right: 0, width: HANDLE_SIZE * 2, height: HANDLE_SIZE * 2, cursor: 'nesw-resize' } },
        { dir: 'sw', style: { ...handleBase, bottom: 0, left: 0, width: HANDLE_SIZE * 2, height: HANDLE_SIZE * 2, cursor: 'nesw-resize' } },
        { dir: 'se', style: { ...handleBase, bottom: 0, right: 0, width: HANDLE_SIZE * 2, height: HANDLE_SIZE * 2, cursor: 'nwse-resize' } },
    ]

    return (
        <div
            className="absolute flex flex-col rounded-lg overflow-hidden shadow-2xl shadow-black/60 border border-gray-700/50"
            style={{ ...termStyle, overflow: 'visible' }}
        >
            {/* Resize handles (invisible grab zones) */}
            {!isMaximized && handles.map(({ dir, style }) => (
                <div
                    key={dir}
                    style={style}
                    onMouseDown={handleResizeStart(dir)}
                />
            ))}

            {/* Title bar */}
            <div
                className="h-7 bg-[#2d2d2d] flex items-center justify-between px-2 cursor-move select-none shrink-0 border-b border-[#1a1a1a]"
                onMouseDown={handleMouseDown}
                style={{ borderRadius: '8px 8px 0 0' }}
            >
                <div className="flex items-center gap-1.5">
                    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg">
                        <rect x="1" y="2" width="14" height="12" rx="1" fill="none" stroke="#888" strokeWidth="1.5" />
                        <line x1="1" y1="5" x2="15" y2="5" stroke="#888" strokeWidth="1" />
                    </svg>
                    <span className="text-[11px] text-gray-400 font-normal">{username}@{hostname}:~</span>
                </div>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => setIsMinimized(true)}
                        className="w-5 h-5 flex items-center justify-center rounded-sm hover:bg-gray-600/50 transition-colors text-gray-500 hover:text-gray-300"
                    >
                        <Minus size={12} />
                    </button>
                    <button
                        onClick={handleMaximize}
                        className="w-5 h-5 flex items-center justify-center rounded-sm hover:bg-gray-600/50 transition-colors text-gray-500 hover:text-gray-300"
                    >
                        <Square size={9} />
                    </button>
                    <button
                        className="w-5 h-5 flex items-center justify-center rounded-sm hover:bg-red-500/80 transition-colors text-gray-500 hover:text-white"
                    >
                        <X size={12} />
                    </button>
                </div>
            </div>

            {/* Menu bar - XFCE style */}
            <div className="h-6 bg-[#2d2d2d] flex items-center px-3 gap-2 shrink-0 border-b border-[#1a1a1a] text-[11px] text-gray-400 select-none">
                <span className="px-3 py-0.5 hover:bg-white/10 cursor-pointer transition-colors rounded-sm">File</span>
                <span className="px-3 py-0.5 hover:bg-white/10 cursor-pointer transition-colors rounded-sm">Actions</span>
                <span className="px-3 py-0.5 hover:bg-white/10 cursor-pointer transition-colors rounded-sm">Edit</span>
                <span className="px-3 py-0.5 hover:bg-white/10 cursor-pointer transition-colors rounded-sm">View</span>
                <span className="px-3 py-0.5 hover:bg-white/10 cursor-pointer transition-colors rounded-sm">Help</span>
            </div>

            {/* Terminal body */}
            <div
                ref={scrollRef}
                className="flex-1 bg-gray-950/95 p-3 overflow-y-auto terminal-scroll font-mono text-sm leading-relaxed"
                onClick={handleTerminalClick}
                style={{ borderRadius: '0 0 8px 8px' }}
            >

                {/* History */}
                {terminalHistory.map((entry, i) => (
                    <div key={i} className="mb-0.5">
                        {entry.type === 'prompt' ? (
                            <div>
                                <span className="font-bold" style={{ color: '#00E5FF' }}>┌──(</span>
                                <span className="font-bold" style={{ color: '#2979FF' }}>{username}㉿{hostname}</span>
                                <span className="font-bold" style={{ color: '#00E5FF' }}>)</span>
                                <span className="font-bold" style={{ color: '#E6E6E6' }}>-[</span>
                                <span className="font-bold" style={{ color: '#00E5FF' }}>~</span>
                                <span className="font-bold" style={{ color: '#E6E6E6' }}>]</span>
                                <br />
                                <span className="font-bold" style={{ color: '#00E5FF' }}>└─</span>
                                <span className="font-bold" style={{ color: '#2979FF' }}>$ </span>
                                <span>{colorizeCommand(entry.text)}</span>
                            </div>
                        ) : entry.type === 'error' ? (
                            <div className="text-red-400 pl-0 whitespace-pre-wrap">{entry.text}</div>
                        ) : (
                            <div style={{ color: '#f8f8f2' }} className="pl-0 whitespace-pre-wrap">{entry.text}</div>
                        )}
                    </div>
                ))}

                {/* Current prompt */}
                <div className="flex flex-col">
                    <div>
                        <span className="font-bold" style={{ color: '#00E5FF' }}>┌──(</span>
                        <span className="font-bold" style={{ color: '#2979FF' }}>{username}㉿{hostname}</span>
                        <span className="font-bold" style={{ color: '#00E5FF' }}>)</span>
                        <span className="font-bold" style={{ color: '#E6E6E6' }}>-[</span>
                        <span className="font-bold" style={{ color: '#00E5FF' }}>~</span>
                        <span className="font-bold" style={{ color: '#E6E6E6' }}>]</span>
                    </div>
                    <form onSubmit={handleSubmit} className="flex items-center">
                        <span className="font-bold" style={{ color: '#00E5FF' }}>└─</span>
                        <span className="font-bold" style={{ color: '#2979FF' }}>$ </span>
                        <input
                            ref={inputRef}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="flex-1 bg-transparent text-gray-200 outline-none caret-cyan-400 font-mono text-sm ml-1"
                            autoFocus
                            spellCheck={false}
                            autoComplete="off"
                        />
                    </form>
                </div>
            </div>
        </div>
    )
}
