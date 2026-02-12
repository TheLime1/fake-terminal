import { Wifi, Volume2, BatteryMedium, ChevronDown, Monitor, FolderOpen, Terminal as TerminalIcon } from 'lucide-react'
import useStore from '../store'

export default function Taskbar() {
    const fakeTime = useStore((s) => s.fakeTime)
    const fakeDate = useStore((s) => s.fakeDate)

    return (
        <div className="h-7 bg-[#111111]/95 backdrop-blur-sm flex items-center justify-between px-2 text-white text-[11px] select-none z-50 shadow-md">
            {/* Left side — App launcher icons */}
            <div className="flex items-center h-full gap-1">
                {/* Kali dragon icon (app menu) */}
                <button className="h-full px-2 flex items-center hover:bg-white/10 transition-colors">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                    </svg>
                </button>

                {/* Quick-launch icons */}
                <button className="h-full px-2 flex items-center hover:bg-white/10 transition-colors">
                    <Monitor size={14} className="text-gray-400" />
                </button>
                <button className="h-full px-2 flex items-center hover:bg-white/10 transition-colors">
                    <FolderOpen size={14} className="text-gray-400" />
                </button>
                <button className="h-full px-2 flex items-center hover:bg-white/10 transition-colors">
                    <TerminalIcon size={14} className="text-gray-400" />
                </button>

                {/* Separator */}
                <div className="w-px h-3.5 bg-gray-700 mx-1.5" />

                {/* Active window indicator */}
                <div className="h-full flex items-center px-3 bg-[#2a5fb4]/80 text-white text-[11px] font-normal gap-2 border-b-2 border-[#5a9aff]">
                    <TerminalIcon size={12} className="text-gray-300" />
                    <span className="tracking-tight">root@kali:~</span>
                </div>
            </div>

            {/* Right side — System tray */}
            <div className="flex items-center h-full gap-1">
                {/* Time & Date */}
                <div className="h-full flex items-center px-3 hover:bg-white/10 transition-colors cursor-pointer">
                    <span className="text-gray-300 font-normal">{fakeTime}</span>
                </div>

                {/* Separator */}
                <div className="w-px h-3.5 bg-gray-700" />

                {/* Tray icons group */}
                <div className="h-full flex items-center px-2.5 gap-3 hover:bg-white/10 transition-colors cursor-pointer">
                    <Wifi size={13} className="text-gray-400" />
                    <Volume2 size={13} className="text-gray-400" />
                    <div className="flex items-center gap-1">
                        <BatteryMedium size={15} className="text-gray-400" />
                        <span className="text-gray-500 text-[10px]">94%</span>
                    </div>
                </div>

                {/* Separator */}
                <div className="w-px h-3.5 bg-gray-700" />

                {/* User / Power area */}
                <button className="h-full px-2.5 flex items-center gap-1.5 hover:bg-white/10 transition-colors">
                    <div className="w-4 h-4 rounded-full bg-gray-600 flex items-center justify-center text-[8px] font-bold text-gray-300">K</div>
                    <ChevronDown size={9} className="text-gray-600" />
                </button>
            </div>
        </div>
    )
}
