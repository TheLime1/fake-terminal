import Taskbar from './Taskbar'
import Terminal from './Terminal'
import { Trash2, HardDrive, Home } from 'lucide-react'

export default function Desktop() {
    return (
        <div className="w-screen h-screen relative overflow-hidden select-none">
            {/* Kali Linux wallpaper */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('/kali-wallpaper.png')` }}
            />

            {/* Taskbar */}
            <Taskbar />

            {/* Terminal */}
            <Terminal />

            {/* Desktop icons — XFCE style on the left */}
            <div className="absolute top-12 left-5 space-y-5">
                <DesktopIcon icon={<Trash2 size={28} className="text-gray-300" />} label="Trash" />
                <DesktopIcon icon={<HardDrive size={28} className="text-gray-300" />} label="File System" />
                <DesktopIcon icon={<Home size={28} className="text-gray-300" />} label="Home" />
            </div>
        </div>
    )
}

function DesktopIcon({ icon, label }) {
    return (
        <div className="flex flex-col items-center gap-1.5 cursor-pointer group w-[72px]">
            <div className="w-12 h-12 flex items-center justify-center group-hover:bg-white/10 rounded transition-all">
                {icon}
            </div>
            <span className="text-[10px] text-white text-center leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] group-hover:underline">
                {label}
            </span>
        </div>
    )
}
