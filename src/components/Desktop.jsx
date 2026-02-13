import Taskbar from './Taskbar'
import Terminal from './Terminal'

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
                <DesktopIcon icon="/icons/user-trash.svg" label="Trash" />
                <DesktopIcon icon="/icons/system-file-manager.svg" label="File System" />
                <DesktopIcon icon="/icons/user-home.svg" label="Home" />
            </div>
        </div>
    )
}

function DesktopIcon({ icon, label }) {
    return (
        <div className="flex flex-col items-center gap-1.5 cursor-pointer group w-[72px]">
            <div className="w-12 h-12 flex items-center justify-center group-hover:bg-white/10 rounded transition-all">
                <img src={icon} alt={label} className="w-10 h-10 drop-shadow-lg" draggable={false} />
            </div>
            <span className="text-[10px] text-white text-center leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] group-hover:underline">
                {label}
            </span>
        </div>
    )
}
