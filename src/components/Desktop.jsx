import Taskbar from './Taskbar'
import Terminal from './Terminal'
import Notepad from './Notepad'
import kaliWallpaper from '../assets/kali-wallpaper.png'
import userTrashIcon from '../assets/icons/user-trash.svg'
import fileManagerIcon from '../assets/icons/system-file-manager.svg'
import userHomeIcon from '../assets/icons/user-home.svg'
import firefoxIcon from '../assets/icons/firefox.svg'
import textEditorIcon from '../assets/icons/accessories-text-editor.svg'
import useStore from '../store'

export default function Desktop() {
    const openNotepad = useStore((s) => s.openNotepad)

    return (
        <div className="w-screen h-screen relative overflow-hidden select-none">
            {/* Kali Linux wallpaper */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${kaliWallpaper})` }}
            />

            {/* Taskbar */}
            <Taskbar />

            {/* Terminal */}
            <Terminal />

            {/* Notepad */}
            <Notepad />

            {/* Desktop icons — XFCE style on the left */}
            <div className="absolute top-12 left-5 space-y-5">
                <DesktopIcon icon={userTrashIcon} label="Trash" />
                <DesktopIcon icon={fileManagerIcon} label="File System" />
                <DesktopIcon icon={userHomeIcon} label="Home" />
                <DesktopIcon icon={firefoxIcon} label="Firefox" />
                <DesktopIcon icon={textEditorIcon} label="Tutorial" onDoubleClick={openNotepad} />
            </div>
        </div>
    )
}

function DesktopIcon({ icon, label, onDoubleClick }) {
    return (
        <div className="flex flex-col items-center gap-1.5 cursor-pointer group w-[72px]" onDoubleClick={onDoubleClick}>
            <div className="w-12 h-12 flex items-center justify-center group-hover:bg-white/10 rounded transition-all">
                <img src={icon} alt={label} className="w-10 h-10 drop-shadow-lg" draggable={false} />
            </div>
            <span className="text-[10px] text-white text-center leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] group-hover:underline">
                {label}
            </span>
        </div>
    )
}
