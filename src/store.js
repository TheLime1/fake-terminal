import { create } from 'zustand'

const useStore = create((set, get) => ({
    // Username
    username: 'kali',
    setUsername: (name) => set({ username: name }),

    // Fake Time & Date (Tunisia Time - UTC+1)
    fakeTime: '12:24 AM',
    fakeDate: 'Thu 13 Feb',
    setFakeTime: (time) => set({ fakeTime: time }),
    setFakeDate: (date) => set({ fakeDate: date }),

    // Script Steps
    steps: [
        { command: 'whoami', output: 'root' },
        { command: 'uname -a', output: 'Linux kali 6.1.0-kali9-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.27-1kali1 (2024-05-30) x86_64 GNU/Linux' },
        { command: 'ls', output: 'Desktop  Documents  Downloads  Music  Pictures  Public  Templates  Videos' },
    ],

    // Current step index
    currentStepIndex: 0,

    // Actions
    addStep: () =>
        set((state) => ({
            steps: [...state.steps, { command: '', output: '' }],
        })),

    removeStep: (index) =>
        set((state) => ({
            steps: state.steps.filter((_, i) => i !== index),
            currentStepIndex: Math.min(state.currentStepIndex, Math.max(0, state.steps.length - 2)),
        })),

    updateStep: (index, field, value) =>
        set((state) => ({
            steps: state.steps.map((step, i) =>
                i === index ? { ...step, [field]: value } : step
            ),
        })),

    resetStepCounter: () => set({ currentStepIndex: 0 }),

    // Run all steps at once
    runAllSteps: () => {
        const state = get()
        const { steps, currentStepIndex, terminalHistory } = state
        const newEntries = []
        for (let i = currentStepIndex; i < steps.length; i++) {
            newEntries.push({ type: 'prompt', text: steps[i].command })
            if (steps[i].output) {
                newEntries.push({ type: 'success', text: steps[i].output })
            }
        }
        set({
            terminalHistory: [...terminalHistory, ...newEntries],
            currentStepIndex: steps.length,
        })
    },

    // Execute command: checks against current step
    executeCommand: (input) => {
        const state = get()
        const { steps, currentStepIndex } = state
        const trimmedInput = input.trim()

        if (trimmedInput === 'clear') {
            return { type: 'clear' }
        }

        if (currentStepIndex < steps.length) {
            const currentStep = steps[currentStepIndex]
            if (trimmedInput === currentStep.command) {
                set({ currentStepIndex: currentStepIndex + 1 })
                return { type: 'success', output: currentStep.output }
            }
        }

        return { type: 'error', output: `bash: ${trimmedInput}: command not found` }
    },

    // Terminal history
    terminalHistory: [],
    addToHistory: (entry) =>
        set((state) => ({
            terminalHistory: [...state.terminalHistory, entry],
        })),
    clearHistory: () => set({ terminalHistory: [] }),
}))

export default useStore
