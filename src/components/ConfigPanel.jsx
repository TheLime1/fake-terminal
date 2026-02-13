import { useState, useEffect, useRef } from 'react'
import { X, Plus, Trash2, Clock, Calendar, RotateCcw, ChevronRight, GripVertical, User, Play, Upload, ClipboardPaste } from 'lucide-react'
import useStore from '../store'
import faketerminalLogo from '../assets/fake_terminal_logo.png'

export default function ConfigPanel() {
    const [isOpen, setIsOpen] = useState(false)

    const fakeTime = useStore((s) => s.fakeTime)
    const fakeDate = useStore((s) => s.fakeDate)
    const setFakeTime = useStore((s) => s.setFakeTime)
    const setFakeDate = useStore((s) => s.setFakeDate)
    const username = useStore((s) => s.username)
    const setUsername = useStore((s) => s.setUsername)
    const hostname = useStore((s) => s.hostname)
    const setHostname = useStore((s) => s.setHostname)
    const steps = useStore((s) => s.steps)
    const currentStepIndex = useStore((s) => s.currentStepIndex)
    const addStep = useStore((s) => s.addStep)
    const removeStep = useStore((s) => s.removeStep)
    const updateStep = useStore((s) => s.updateStep)
    const resetStepCounter = useStore((s) => s.resetStepCounter)
    const runAllSteps = useStore((s) => s.runAllSteps)
    const importSteps = useStore((s) => s.importSteps)
    const fileInputRef = useRef(null)

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0]
        if (!file) return
        const reader = new FileReader()
        reader.onload = (ev) => {
            try {
                const data = JSON.parse(ev.target.result)
                importSteps(data)
            } catch {
                alert('Invalid JSON file')
            }
        }
        reader.readAsText(file)
        e.target.value = '' // reset so same file can be re-uploaded
    }

    // Ctrl+Shift+G hotkey to toggle
    useEffect(() => {
        const handler = (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'G') {
                e.preventDefault()
                setIsOpen((prev) => !prev)
            }
        }
        window.addEventListener('keydown', handler)
        return () => window.removeEventListener('keydown', handler)
    }, [])

    return (
        <>
            {/* Overlay when open */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-[998] transition-opacity"
                    style={{ background: 'rgba(14,14,14,0.55)', backdropFilter: 'blur(4px)' }}
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Panel */}
            <div
                className={`fixed top-0 right-0 h-full z-[999] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    } flex flex-col`}
                style={{
                    width: 420,
                    background: '#0e0e0e',
                    borderLeft: '1px solid #5b5a58',
                    boxShadow: '-8px 0 32px rgba(0,0,0,0.6)',
                }}
            >
                {/* Header */}
                <div
                    className="h-14 flex items-center justify-between px-5 shrink-0"
                    style={{ borderBottom: '1px solid #5b5a58' }}
                >
                    <div className="flex items-center gap-2.5">
                        <img src={faketerminalLogo} alt="Logo" className="w-8 h-8 object-contain rounded-md" />
                        <div>
                            <h2 className="text-sm font-bold tracking-wide" style={{ color: '#f5f3ed' }}>GOD MODE</h2>
                            <p className="text-[10px] uppercase tracking-widest" style={{ color: '#a8a6a2' }}>Config Panel</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg transition-colors"
                        style={{ color: '#a8a6a2' }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = '#5b5a58'; e.currentTarget.style.color = '#f5f3ed' }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#a8a6a2' }}
                    >
                        <X size={16} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto config-scroll p-5 space-y-6">

                    {/* Username Section */}
                    <div className="space-y-3">
                        <h3
                            className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2"
                            style={{ color: '#a8a6a2' }}
                        >
                            <User size={12} />
                            Terminal Identity
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-[10px] uppercase tracking-wider mb-1 block" style={{ color: '#5b5a58' }}>Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full rounded-lg px-3 py-2 text-sm outline-none transition-all font-mono"
                                    style={{
                                        background: '#1a1a1a',
                                        border: '1px solid #5b5a58',
                                        color: '#f5f3ed',
                                    }}
                                    onFocus={(e) => { e.target.style.borderColor = '#dd3118'; e.target.style.boxShadow = '0 0 0 2px rgba(221,49,24,0.15)' }}
                                    onBlur={(e) => { e.target.style.borderColor = '#5b5a58'; e.target.style.boxShadow = 'none' }}
                                    placeholder="root"
                                />
                            </div>
                            <div>
                                <label className="text-[10px] uppercase tracking-wider mb-1 block" style={{ color: '#5b5a58' }}>Hostname</label>
                                <input
                                    type="text"
                                    value={hostname}
                                    onChange={(e) => setHostname(e.target.value)}
                                    className="w-full rounded-lg px-3 py-2 text-sm outline-none transition-all font-mono"
                                    style={{
                                        background: '#1a1a1a',
                                        border: '1px solid #5b5a58',
                                        color: '#f5f3ed',
                                    }}
                                    onFocus={(e) => { e.target.style.borderColor = '#dd3118'; e.target.style.boxShadow = '0 0 0 2px rgba(221,49,24,0.15)' }}
                                    onBlur={(e) => { e.target.style.borderColor = '#5b5a58'; e.target.style.boxShadow = 'none' }}
                                    placeholder="kali"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div style={{ height: 1, background: 'linear-gradient(to right, transparent, #5b5a58, transparent)' }} />

                    {/* Time & Date Section */}
                    <div className="space-y-3">
                        <h3
                            className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2"
                            style={{ color: '#a8a6a2' }}
                        >
                            <Clock size={12} />
                            Time & Date
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-[10px] uppercase tracking-wider mb-1 block" style={{ color: '#5b5a58' }}>Time</label>
                                <input
                                    type="text"
                                    value={fakeTime}
                                    onChange={(e) => setFakeTime(e.target.value)}
                                    className="w-full rounded-lg px-3 py-2 text-sm outline-none transition-all font-mono"
                                    style={{
                                        background: '#1a1a1a',
                                        border: '1px solid #5b5a58',
                                        color: '#f5f3ed',
                                    }}
                                    onFocus={(e) => { e.target.style.borderColor = '#dd3118'; e.target.style.boxShadow = '0 0 0 2px rgba(221,49,24,0.15)' }}
                                    onBlur={(e) => { e.target.style.borderColor = '#5b5a58'; e.target.style.boxShadow = 'none' }}
                                    placeholder="11:42 PM"
                                />
                            </div>
                            <div>
                                <label className="text-[10px] uppercase tracking-wider mb-1 block" style={{ color: '#5b5a58' }}>Date</label>
                                <input
                                    type="text"
                                    value={fakeDate}
                                    onChange={(e) => setFakeDate(e.target.value)}
                                    className="w-full rounded-lg px-3 py-2 text-sm outline-none transition-all font-mono"
                                    style={{
                                        background: '#1a1a1a',
                                        border: '1px solid #5b5a58',
                                        color: '#f5f3ed',
                                    }}
                                    onFocus={(e) => { e.target.style.borderColor = '#dd3118'; e.target.style.boxShadow = '0 0 0 2px rgba(221,49,24,0.15)' }}
                                    onBlur={(e) => { e.target.style.borderColor = '#5b5a58'; e.target.style.boxShadow = 'none' }}
                                    placeholder="Feb 12"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div style={{ height: 1, background: 'linear-gradient(to right, transparent, #5b5a58, transparent)' }} />

                    {/* Script Builder Section */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h3
                                className="text-xs uppercase tracking-widest font-semibold flex items-center gap-2"
                                style={{ color: '#a8a6a2' }}
                            >
                                <ChevronRight size={12} />
                                Script Builder
                            </h3>
                            <div className="flex items-center gap-1.5">
                                <span
                                    className="text-[10px] px-2 py-0.5 rounded-full font-mono"
                                    style={{ background: 'rgba(221,49,24,0.15)', color: '#dd3118' }}
                                >
                                    Step {currentStepIndex + 1} / {steps.length}
                                </span>
                                <button
                                    onClick={resetStepCounter}
                                    className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors"
                                    style={{ color: '#a8a6a2' }}
                                    onMouseEnter={(e) => { e.currentTarget.style.background = '#5b5a58'; e.currentTarget.style.color = '#dd3118' }}
                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#a8a6a2' }}
                                    title="Reset step counter"
                                >
                                    <RotateCcw size={12} />
                                </button>
                            </div>
                        </div>

                        {/* Upload JSON button */}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".json"
                            onChange={handleFileUpload}
                            style={{ display: 'none' }}
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="w-full py-2 rounded-xl flex items-center justify-center gap-2 text-xs font-medium transition-all"
                            style={{
                                border: '1px solid #5b5a58',
                                color: '#a8a6a2',
                                background: 'transparent',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = '#f5f3ed'
                                e.currentTarget.style.borderColor = '#dd3118'
                                e.currentTarget.style.background = 'rgba(221,49,24,0.08)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = '#a8a6a2'
                                e.currentTarget.style.borderColor = '#5b5a58'
                                e.currentTarget.style.background = 'transparent'
                            }}
                        >
                            <Upload size={13} />
                            Import from File
                        </button>
                        <button
                            onClick={async () => {
                                try {
                                    const text = await navigator.clipboard.readText()
                                    const data = JSON.parse(text)
                                    importSteps(data)
                                } catch {
                                    alert('Clipboard does not contain valid JSON')
                                }
                            }}
                            className="w-full py-2 rounded-xl flex items-center justify-center gap-2 text-xs font-medium transition-all"
                            style={{
                                border: '1px solid #5b5a58',
                                color: '#a8a6a2',
                                background: 'transparent',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = '#f5f3ed'
                                e.currentTarget.style.borderColor = '#dd3118'
                                e.currentTarget.style.background = 'rgba(221,49,24,0.08)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = '#a8a6a2'
                                e.currentTarget.style.borderColor = '#5b5a58'
                                e.currentTarget.style.background = 'transparent'
                            }}
                        >
                            <ClipboardPaste size={13} />
                            Paste from Clipboard
                        </button>

                        {/* Steps list */}
                        <div className="space-y-3">
                            {steps.map((step, index) => (
                                <div
                                    key={index}
                                    className="relative rounded-xl p-3 space-y-2 transition-all duration-200"
                                    style={{
                                        background: index === currentStepIndex
                                            ? 'rgba(221,49,24,0.06)'
                                            : index < currentStepIndex
                                                ? 'rgba(91,90,88,0.15)'
                                                : 'rgba(91,90,88,0.25)',
                                        border: index === currentStepIndex
                                            ? '1px solid rgba(221,49,24,0.3)'
                                            : index < currentStepIndex
                                                ? '1px solid rgba(91,90,88,0.2)'
                                                : '1px solid rgba(91,90,88,0.35)',
                                        opacity: index < currentStepIndex ? 0.5 : 1,
                                        boxShadow: index === currentStepIndex ? '0 4px 20px rgba(221,49,24,0.08)' : 'none',
                                    }}
                                >
                                    {/* Step header */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <GripVertical size={12} style={{ color: '#5b5a58' }} />
                                            <span
                                                className="text-[10px] font-bold uppercase tracking-wider"
                                                style={{
                                                    color: index === currentStepIndex
                                                        ? '#dd3118'
                                                        : index < currentStepIndex
                                                            ? '#4ade80'
                                                            : '#5b5a58'
                                                }}
                                            >
                                                {index < currentStepIndex ? '✓' : ''} Step {index + 1}
                                            </span>
                                            {index === currentStepIndex && (
                                                <span
                                                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                                                    style={{ background: '#dd3118' }}
                                                />
                                            )}
                                        </div>
                                        <button
                                            onClick={() => removeStep(index)}
                                            className="w-6 h-6 flex items-center justify-center rounded-md transition-colors"
                                            style={{ color: '#5b5a58' }}
                                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(221,49,24,0.15)'; e.currentTarget.style.color = '#dd3118' }}
                                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#5b5a58' }}
                                        >
                                            <Trash2 size={11} />
                                        </button>
                                    </div>

                                    {/* Command input */}
                                    <div>
                                        <label className="text-[9px] uppercase tracking-wider mb-0.5 block" style={{ color: '#5b5a58' }}>Command</label>
                                        <input
                                            type="text"
                                            value={step.command}
                                            onChange={(e) => updateStep(index, 'command', e.target.value)}
                                            className="w-full rounded-lg px-3 py-1.5 text-xs outline-none transition-all font-mono"
                                            style={{
                                                background: '#0e0e0e',
                                                border: '1px solid rgba(91,90,88,0.4)',
                                                color: '#dd3118',
                                            }}
                                            onFocus={(e) => { e.target.style.borderColor = '#dd3118' }}
                                            onBlur={(e) => { e.target.style.borderColor = 'rgba(91,90,88,0.4)' }}
                                            placeholder="e.g. cat file.txt"
                                        />
                                    </div>

                                    {/* Output input */}
                                    <div>
                                        <label className="text-[9px] uppercase tracking-wider mb-0.5 block" style={{ color: '#5b5a58' }}>Output</label>
                                        <textarea
                                            value={step.output}
                                            onChange={(e) => updateStep(index, 'output', e.target.value)}
                                            className="w-full rounded-lg px-3 py-1.5 text-xs outline-none transition-all font-mono resize-none"
                                            style={{
                                                background: '#0e0e0e',
                                                border: '1px solid rgba(91,90,88,0.4)',
                                                color: '#4ade80',
                                            }}
                                            onFocus={(e) => { e.target.style.borderColor = '#dd3118' }}
                                            onBlur={(e) => { e.target.style.borderColor = 'rgba(91,90,88,0.4)' }}
                                            rows={2}
                                            placeholder="Expected terminal output..."
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Add step button */}
                        <button
                            onClick={addStep}
                            className="w-full py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs font-medium transition-all"
                            style={{
                                border: '1px dashed #5b5a58',
                                color: '#a8a6a2',
                                background: 'transparent',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = '#dd3118'
                                e.currentTarget.style.borderColor = '#dd3118'
                                e.currentTarget.style.background = 'rgba(221,49,24,0.05)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = '#a8a6a2'
                                e.currentTarget.style.borderColor = '#5b5a58'
                                e.currentTarget.style.background = 'transparent'
                            }}
                        >
                            <Plus size={14} />
                            Add Step
                        </button>

                        {/* Run all steps button */}
                        <button
                            onClick={runAllSteps}
                            disabled={currentStepIndex >= steps.length}
                            className="w-full py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs font-bold tracking-wide transition-all"
                            style={{
                                background: currentStepIndex >= steps.length ? 'rgba(91,90,88,0.3)' : '#dd3118',
                                color: currentStepIndex >= steps.length ? '#5b5a58' : '#f5f3ed',
                                border: 'none',
                                cursor: currentStepIndex >= steps.length ? 'not-allowed' : 'pointer',
                                boxShadow: currentStepIndex >= steps.length ? 'none' : '0 4px 16px rgba(221,49,24,0.3)',
                            }}
                            onMouseEnter={(e) => {
                                if (currentStepIndex < steps.length) {
                                    e.currentTarget.style.background = '#c42a14'
                                    e.currentTarget.style.boxShadow = '0 6px 24px rgba(221,49,24,0.45)'
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (currentStepIndex < steps.length) {
                                    e.currentTarget.style.background = '#dd3118'
                                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(221,49,24,0.3)'
                                }
                            }}
                        >
                            <Play size={14} />
                            {currentStepIndex >= steps.length ? 'All Steps Completed' : 'Run All Steps'}
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <div
                    className="h-12 flex items-center justify-center px-5 shrink-0"
                    style={{ borderTop: '1px solid #5b5a58' }}
                >
                    <p className="text-[10px] tracking-wider" style={{ color: '#5b5a58' }}>
                        Press <kbd
                            className="px-1.5 py-0.5 rounded font-mono text-[9px]"
                            style={{ background: '#1a1a1a', color: '#a8a6a2', border: '1px solid #5b5a58' }}
                        >Ctrl+Shift+G</kbd> to toggle
                    </p>
                </div>
            </div>
        </>
    )
}
