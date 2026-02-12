import { useState, useRef, useEffect } from 'react'
import { Minus, Square, X } from 'lucide-react'
import useStore from '../store'

export default function Terminal() {
    const [input, setInput] = useState('')
    const [position, setPosition] = useState({ x: 80, y: 60 })
    const [size, setSize] = useState({ width: 720, height: 460 })
    const [isDragging, setIsDragging] = useState(false)
    const [isMaximized, setIsMaximized] = useState(false)
    const [isMinimized, setIsMinimized] = useState(false)
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
    const [preMaxPos, setPreMaxPos] = useState({ x: 80, y: 60 })

    const terminalHistory = useStore((s) => s.terminalHistory)
    const addToHistory = useStore((s) => s.addToHistory)
    const clearHistory = useStore((s) => s.clearHistory)
    const executeCommand = useStore((s) => s.executeCommand)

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

    // Dragging logic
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

    const handleMaximize = () => {
        if (!isMaximized) {
            setPreMaxPos(position)
            setPosition({ x: 0, y: 28 })
            setIsMaximized(true)
        } else {
            setPosition(preMaxPos)
            setIsMaximized(false)
        }
    }

    if (isMinimized) return null

    const termStyle = isMaximized
        ? { left: 0, top: 28, width: '100vw', height: 'calc(100vh - 28px)' }
        : { left: position.x, top: position.y, width: size.width, height: size.height }

    return (
        <div
            className="absolute flex flex-col rounded-lg overflow-hidden shadow-2xl shadow-black/60 border border-gray-700/50"
            style={termStyle}
        >
            {/* Title bar */}
            <div
                className="h-7 bg-[#2d2d2d] flex items-center justify-between px-2 cursor-move select-none shrink-0 border-b border-[#1a1a1a]"
                onMouseDown={handleMouseDown}
            >
                <div className="flex items-center gap-1.5">
                    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg">
                        <rect x="1" y="2" width="14" height="12" rx="1" fill="none" stroke="#888" strokeWidth="1.5" />
                        <line x1="1" y1="5" x2="15" y2="5" stroke="#888" strokeWidth="1" />
                    </svg>
                    <span className="text-[11px] text-gray-400 font-normal">root@kali:~</span>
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
            <div className="h-6 bg-[#2d2d2d] flex items-center px-2 gap-1 shrink-0 border-b border-[#1a1a1a] text-[11px] text-gray-400 select-none">
                <span className="px-2.5 py-0.5 hover:bg-white/10 cursor-pointer transition-colors rounded-sm">File</span>
                <span className="px-2.5 py-0.5 hover:bg-white/10 cursor-pointer transition-colors rounded-sm">Actions</span>
                <span className="px-2.5 py-0.5 hover:bg-white/10 cursor-pointer transition-colors rounded-sm">Edit</span>
                <span className="px-2.5 py-0.5 hover:bg-white/10 cursor-pointer transition-colors rounded-sm">View</span>
                <span className="px-2.5 py-0.5 hover:bg-white/10 cursor-pointer transition-colors rounded-sm">Help</span>
            </div>

            {/* Terminal body */}
            <div
                ref={scrollRef}
                className="flex-1 bg-gray-950/95 p-3 overflow-y-auto terminal-scroll font-mono text-sm leading-relaxed"
                onClick={handleTerminalClick}
            >
                {/* Welcome message */}
                <div className="text-gray-500 mb-3 text-xs">
                    <p>┌──(kali㉿kali)-[~]</p>
                    <p className="text-gray-600">Welcome to Kali GNU/Linux Rolling</p>
                    <p className="text-gray-600 mb-2">Last login: Thu Feb 12 23:42:00 2026</p>
                </div>

                {/* History */}
                {terminalHistory.map((entry, i) => (
                    <div key={i} className="mb-0.5">
                        {entry.type === 'prompt' ? (
                            <div>
                                <span className="text-cyan-400 font-bold">┌──(</span>
                                <span className="text-cyan-300 font-bold">kali㉿kali</span>
                                <span className="text-cyan-400 font-bold">)-[</span>
                                <span className="text-white font-bold">~</span>
                                <span className="text-cyan-400 font-bold">]</span>
                                <br />
                                <span className="text-cyan-400 font-bold">└─</span>
                                <span className="text-white font-bold">$ </span>
                                <span className="text-gray-200">{entry.text}</span>
                            </div>
                        ) : entry.type === 'error' ? (
                            <div className="text-red-400 pl-0 whitespace-pre-wrap">{entry.text}</div>
                        ) : (
                            <div className="text-green-400 pl-0 whitespace-pre-wrap">{entry.text}</div>
                        )}
                    </div>
                ))}

                {/* Current prompt */}
                <div className="flex flex-col">
                    <div>
                        <span className="text-cyan-400 font-bold">┌──(</span>
                        <span className="text-cyan-300 font-bold">kali㉿kali</span>
                        <span className="text-cyan-400 font-bold">)-[</span>
                        <span className="text-white font-bold">~</span>
                        <span className="text-cyan-400 font-bold">]</span>
                    </div>
                    <form onSubmit={handleSubmit} className="flex items-center">
                        <span className="text-cyan-400 font-bold">└─</span>
                        <span className="text-white font-bold">$ </span>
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
