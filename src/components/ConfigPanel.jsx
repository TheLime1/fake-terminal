import { useState, useEffect } from 'react'
import { X, Plus, Trash2, Clock, Calendar, RotateCcw, ChevronRight, Settings, GripVertical } from 'lucide-react'
import useStore from '../store'

export default function ConfigPanel() {
    const [isOpen, setIsOpen] = useState(false)

    const fakeTime = useStore((s) => s.fakeTime)
    const fakeDate = useStore((s) => s.fakeDate)
    const setFakeTime = useStore((s) => s.setFakeTime)
    const setFakeDate = useStore((s) => s.setFakeDate)
    const steps = useStore((s) => s.steps)
    const currentStepIndex = useStore((s) => s.currentStepIndex)
    const addStep = useStore((s) => s.addStep)
    const removeStep = useStore((s) => s.removeStep)
    const updateStep = useStore((s) => s.updateStep)
    const resetStepCounter = useStore((s) => s.resetStepCounter)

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
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[998] transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Panel */}
            <div
                className={`fixed top-0 right-0 h-full w-[420px] bg-gray-900/98 border-l border-gray-700/60 z-[999] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                    } flex flex-col shadow-2xl shadow-black/50`}
            >
                {/* Header */}
                <div className="h-14 border-b border-gray-700/60 flex items-center justify-between px-5 shrink-0">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                            <Settings size={16} className="text-white" />
                        </div>
                        <div>
                            <h2 className="text-white text-sm font-bold tracking-wide">GOD MODE</h2>
                            <p className="text-gray-500 text-[10px] uppercase tracking-widest">Config Panel</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-700/60 transition-colors text-gray-500 hover:text-white"
                    >
                        <X size={16} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto config-scroll p-5 space-y-6">
                    {/* Time & Date Section */}
                    <div className="space-y-3">
                        <h3 className="text-xs uppercase tracking-widest text-gray-500 font-semibold flex items-center gap-2">
                            <Clock size={12} />
                            Time & Date
                        </h3>
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-[10px] uppercase tracking-wider text-gray-600 mb-1 block">Time</label>
                                <input
                                    type="text"
                                    value={fakeTime}
                                    onChange={(e) => setFakeTime(e.target.value)}
                                    className="w-full bg-gray-800/80 border border-gray-700/60 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all font-mono"
                                    placeholder="11:42 PM"
                                />
                            </div>
                            <div>
                                <label className="text-[10px] uppercase tracking-wider text-gray-600 mb-1 block">Date</label>
                                <input
                                    type="text"
                                    value={fakeDate}
                                    onChange={(e) => setFakeDate(e.target.value)}
                                    className="w-full bg-gray-800/80 border border-gray-700/60 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all font-mono"
                                    placeholder="Feb 12"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-gray-700/60 to-transparent" />

                    {/* Script Builder Section */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="text-xs uppercase tracking-widest text-gray-500 font-semibold flex items-center gap-2">
                                <ChevronRight size={12} />
                                Script Builder
                            </h3>
                            <div className="flex items-center gap-1.5">
                                <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full font-mono">
                                    Step {currentStepIndex + 1} / {steps.length}
                                </span>
                                <button
                                    onClick={resetStepCounter}
                                    className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-gray-700/60 transition-colors text-gray-500 hover:text-orange-400"
                                    title="Reset step counter"
                                >
                                    <RotateCcw size={12} />
                                </button>
                            </div>
                        </div>

                        {/* Steps list */}
                        <div className="space-y-3">
                            {steps.map((step, index) => (
                                <div
                                    key={index}
                                    className={`relative rounded-xl border p-3 space-y-2 transition-all duration-200 ${index === currentStepIndex
                                            ? 'bg-cyan-500/5 border-cyan-500/30 shadow-lg shadow-cyan-500/5'
                                            : index < currentStepIndex
                                                ? 'bg-gray-800/30 border-gray-700/30 opacity-50'
                                                : 'bg-gray-800/50 border-gray-700/40'
                                        }`}
                                >
                                    {/* Step header */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <GripVertical size={12} className="text-gray-600" />
                                            <span
                                                className={`text-[10px] font-bold uppercase tracking-wider ${index === currentStepIndex
                                                        ? 'text-cyan-400'
                                                        : index < currentStepIndex
                                                            ? 'text-green-500'
                                                            : 'text-gray-600'
                                                    }`}
                                            >
                                                {index < currentStepIndex ? '✓' : ''} Step {index + 1}
                                            </span>
                                            {index === currentStepIndex && (
                                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                                            )}
                                        </div>
                                        <button
                                            onClick={() => removeStep(index)}
                                            className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-red-500/20 transition-colors text-gray-600 hover:text-red-400"
                                        >
                                            <Trash2 size={11} />
                                        </button>
                                    </div>

                                    {/* Command input */}
                                    <div>
                                        <label className="text-[9px] uppercase tracking-wider text-gray-600 mb-0.5 block">Command</label>
                                        <input
                                            type="text"
                                            value={step.command}
                                            onChange={(e) => updateStep(index, 'command', e.target.value)}
                                            className="w-full bg-gray-900/80 border border-gray-700/40 rounded-lg px-3 py-1.5 text-xs text-cyan-300 outline-none focus:border-cyan-500/50 transition-all font-mono"
                                            placeholder="e.g. cat file.txt"
                                        />
                                    </div>

                                    {/* Output input */}
                                    <div>
                                        <label className="text-[9px] uppercase tracking-wider text-gray-600 mb-0.5 block">Output</label>
                                        <textarea
                                            value={step.output}
                                            onChange={(e) => updateStep(index, 'output', e.target.value)}
                                            className="w-full bg-gray-900/80 border border-gray-700/40 rounded-lg px-3 py-1.5 text-xs text-green-300 outline-none focus:border-green-500/50 transition-all font-mono resize-none"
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
                            className="w-full py-2.5 border border-dashed border-gray-700/60 rounded-xl text-gray-500 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-all flex items-center justify-center gap-2 text-xs font-medium"
                        >
                            <Plus size={14} />
                            Add Step
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <div className="h-12 border-t border-gray-700/60 flex items-center justify-center px-5 shrink-0">
                    <p className="text-[10px] text-gray-600 tracking-wider">
                        Press <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-gray-400 font-mono text-[9px] border border-gray-700">Ctrl+Shift+G</kbd> to toggle
                    </p>
                </div>
            </div>
        </>
    )
}
