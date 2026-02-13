import useStore from '../store'
import kaliLinuxIcon from '../assets/icons/kali-linux.svg'

// ─── Inline SVG Icon Components (Quick Launch) ──────────────────────────────

function ShowDesktopIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="12" height="8.5" rx="1" stroke="currentColor" strokeWidth="1.2" fill="none" />
            <line x1="6" y1="13" x2="10" y2="13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="8" y1="10.5" x2="8" y2="13" stroke="currentColor" strokeWidth="1.2" />
        </svg>
    )
}

function FolderIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M2 4.5C2 3.67 2.67 3 3.5 3H6.29a1 1 0 0 1 .7.29L8 4.3h4.5c.83 0 1.5.67 1.5 1.5v6.2c0 .83-.67 1.5-1.5 1.5h-9A1.5 1.5 0 0 1 2 12V4.5z"
                fill="currentColor"
                opacity="0.9"
            />
        </svg>
    )
}

function TerminalSvgIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1.5" y="2.5" width="13" height="11" rx="1.5" fill="#1a1a1a" stroke="currentColor" strokeWidth="1" />
            <path d="M4 10l2.5-2.5L4 5" stroke="#4ade80" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="8" y1="10" x2="11" y2="10" stroke="#4ade80" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
    )
}

function FirefoxIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <circle cx="8" cy="8.5" r="6" fill="#3366cc" />
            <path
                d="M8 2.5c-.5 0-1 .1-1.5.2C7.5 3.5 8 4.5 8 4.5c-2-1-3.5-.5-3.5-.5C3.5 5.5 3 7 3 8.5 3 11.5 5.2 14 8 14s5-2.5 5-5.5c0-2-.8-3.8-2-5-.5.5-1 1.5-1 1.5s0-1.5-.5-2.5c-.3-.5-.8-1-1.5-1z"
                fill="#ff9500"
            />
            <path
                d="M8 4.5s1 1.5 1 3c0 1-1 2-1 2s2-.5 2-2.5c0-1-.5-1.8-1-2.5-.3.3-.5.5-1 0z"
                fill="#ffdc00"
                opacity="0.7"
            />
        </svg>
    )
}

function WorkspaceSwitcherIcon() {
    // XFCE 2x2 workspace grid with visible dividers
    return (
        <svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="19" height="13" rx="0.5" stroke="#4a4a52" strokeWidth="0.7" fill="#1e1e24" />
            {/* Divider lines */}
            <line x1="10" y1="1" x2="10" y2="13" stroke="#4a4a52" strokeWidth="0.5" />
            <line x1="1" y1="7" x2="19" y2="7" stroke="#4a4a52" strokeWidth="0.5" />
            {/* Top-left — active workspace */}
            <rect x="1" y="1" width="8.5" height="5.5" fill="#4a7ab5" opacity="0.7" />
            {/* Small window representation in active workspace */}
            <rect x="2.5" y="2" width="5" height="3.5" rx="0.3" fill="#6aa0d6" opacity="0.5" />
        </svg>
    )
}

// ─── System Tray SVG Icons ──────────────────────────────────────────────────

function NotificationIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="12" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="1.1" fill="none" />
            <path d="M5 12.5l2-2h-2z" fill="currentColor" />
            <line x1="5" y1="4.8" x2="11" y2="4.8" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
            <line x1="5" y1="7" x2="9.5" y2="7" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
        </svg>
    )
}

function VolumeIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 6.5h2.5L8 3.5v9L4.5 9.5H2a.5.5 0 0 1-.5-.5V7a.5.5 0 0 1 .5-.5z" fill="currentColor" />
            <path d="M10 5.5c.8.8 1.2 1.8 1.2 2.5s-.4 1.7-1.2 2.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" fill="none" />
            <path d="M12 3.8c1.2 1.2 1.8 2.8 1.8 4.2s-.6 3-1.8 4.2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" fill="none" />
        </svg>
    )
}

function NetworkIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Two monitors / wired ethernet */}
            <rect x="1" y="3.5" width="6" height="5" rx="0.8" stroke="currentColor" strokeWidth="1" fill="none" />
            <rect x="9" y="3.5" width="6" height="5" rx="0.8" stroke="currentColor" strokeWidth="1" fill="none" />
            <line x1="4" y1="8.5" x2="4" y2="11" stroke="currentColor" strokeWidth="1" />
            <line x1="12" y1="8.5" x2="12" y2="11" stroke="currentColor" strokeWidth="1" />
            <line x1="4" y1="11" x2="12" y2="11" stroke="currentColor" strokeWidth="1" />
            <rect x="2.5" y="5" width="3" height="2" rx="0.3" fill="currentColor" opacity="0.25" />
            <rect x="10.5" y="5" width="3" height="2" rx="0.3" fill="currentColor" opacity="0.25" />
        </svg>
    )
}

function BatteryIcon({ size = 16 }) {
    return (
        <svg width={size} height={size * 0.65} viewBox="0 0 20 13" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="2" width="14.5" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.1" fill="none" />
            <rect x="15.5" y="4.5" width="2.5" height="4" rx="0.8" fill="currentColor" opacity="0.4" />
            <rect x="2.8" y="3.8" width="10.5" height="5.4" rx="0.5" fill="currentColor" opacity="0.5" />
        </svg>
    )
}

function LockIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3.5" y="7" width="9" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.1" fill="none" />
            <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" fill="none" />
            <circle cx="8" cy="10.5" r="1" fill="currentColor" />
        </svg>
    )
}

function PowerIcon({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="8" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.2" fill="none" />
            <line x1="8" y1="3" x2="8" y2="8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
    )
}

// ─── Window Tab Icons ───────────────────────────────────────────────────────

function MousepadIcon({ size = 13 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="1.5" width="10" height="13" rx="1" fill="#e8e8e8" stroke="#999" strokeWidth="0.8" />
            <line x1="5" y1="4.5" x2="11" y2="4.5" stroke="#bbb" strokeWidth="0.7" />
            <line x1="5" y1="6.5" x2="10" y2="6.5" stroke="#bbb" strokeWidth="0.7" />
            <line x1="5" y1="8.5" x2="11" y2="8.5" stroke="#bbb" strokeWidth="0.7" />
            <line x1="5" y1="10.5" x2="9" y2="10.5" stroke="#bbb" strokeWidth="0.7" />
            <rect x="10" y="3" width="1.5" height="8" rx="0.3" fill="#e74c3c" transform="rotate(-20 11 7)" />
        </svg>
    )
}

function FileManagerTabIcon({ size = 13 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M2 4.5C2 3.67 2.67 3 3.5 3H6.29a1 1 0 0 1 .7.29L8 4.3h4.5c.83 0 1.5.67 1.5 1.5v6.2c0 .83-.67 1.5-1.5 1.5h-9A1.5 1.5 0 0 1 2 12V4.5z"
                fill="#5c94d6"
                stroke="#4a7ab5"
                strokeWidth="0.5"
            />
        </svg>
    )
}

function TerminalTabIcon({ size = 12 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="1" y="2" width="14" height="12" rx="1.5" fill="#282828" stroke="#555" strokeWidth="0.7" />
            <path d="M4 10l2.5-2.5L4 5" stroke="#aaa" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="8" y1="10" x2="11" y2="10" stroke="#aaa" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    )
}

// ─── XFCE Separator ─────────────────────────────────────────────────────────

function PanelSeparator() {
    return <div className="w-px h-[16px] bg-[#3a3a42] mx-[3px]" />
}

// ─── Main Taskbar Component ─────────────────────────────────────────────────

export default function Taskbar() {
    const fakeTime = useStore((s) => s.fakeTime)

    return (
        <div
            className="h-[28px] bg-[#0e0e12] flex items-center text-white text-[12px] select-none relative z-50"
            style={{ fontFamily: "'Noto Sans', 'DejaVu Sans', 'Liberation Sans', sans-serif" }}
        >
            {/* ═══════════ LEFT — App Menu + Quick Launch + Workspaces ═══════════ */}
            <div className="flex items-center h-full shrink-0">
                {/* Kali Dragon (Applications Menu) */}
                <button className="h-full px-[10px] flex items-center hover:bg-white/10 transition-colors" title="Applications">
                    <img src={kaliLinuxIcon} alt="Kali" className="w-[17px] h-[17px]" draggable={false} />
                </button>

                <PanelSeparator />

                {/* Quick Launch */}
                <button className="h-full px-[8px] flex items-center hover:bg-white/10 transition-colors text-[#9ca3af]" title="Show Desktop">
                    <ShowDesktopIcon size={14} />
                </button>
                <button className="h-full px-[8px] flex items-center hover:bg-white/10 transition-colors text-[#d1d5db]" title="File Manager">
                    <FolderIcon size={14} />
                </button>
                <button className="h-full px-[8px] flex items-center hover:bg-white/10 transition-colors text-[#d1d5db]" title="Terminal Emulator">
                    <TerminalSvgIcon size={14} />
                </button>
                <button className="h-full px-[8px] flex items-center hover:bg-white/10 transition-colors" title="Web Browser">
                    <FirefoxIcon size={15} />
                </button>

                <PanelSeparator />

                {/* Workspace Switcher */}
                <button className="h-full px-[6px] flex items-center hover:bg-white/10 transition-colors" title="Workspace 1">
                    <WorkspaceSwitcherIcon />
                </button>

                <PanelSeparator />
            </div>

            {/* ═══════════ MIDDLE — Window Buttons (flex to fill) ═══════════ */}
            <div className="flex items-center h-full flex-1 min-w-0 gap-px">
                {/* Mousepad (inactive) */}
                <button className="h-full flex items-center px-[12px] gap-[6px] text-[11px] text-[#8b8b94] hover:bg-[#1a1a22] transition-colors flex-1 min-w-0 max-w-[200px] border-t-2 border-transparent">
                    <span className="shrink-0"><MousepadIcon size={12} /></span>
                    <span className="truncate">Untitled 2 - Mousepad</span>
                </button>

                {/* Terminal 1 (inactive) */}
                <button className="h-full flex items-center px-[12px] gap-[6px] text-[11px] text-[#6b6b74] hover:bg-[#1a1a22] transition-colors flex-1 min-w-0 max-w-[200px] border-t-2 border-transparent">
                    <span className="shrink-0"><TerminalTabIcon size={11} /></span>
                    <span className="truncate">root@kali: ~</span>
                </button>

                {/* Terminal 2 (inactive) */}
                <button className="h-full flex items-center px-[12px] gap-[6px] text-[11px] text-[#6b6b74] hover:bg-[#1a1a22] transition-colors flex-1 min-w-0 max-w-[200px] border-t-2 border-transparent">
                    <span className="shrink-0"><TerminalTabIcon size={11} /></span>
                    <span className="truncate">root@kali: ~</span>
                </button>

                {/* File Manager (ACTIVE) */}
                <button className="h-full flex items-center px-[12px] gap-[6px] text-[11px] text-white bg-[#1c1c28] hover:bg-[#22222e] transition-colors flex-1 min-w-0 max-w-[200px] border-t-2 border-[#4a8fe2]">
                    <span className="shrink-0"><FileManagerTabIcon size={12} /></span>
                    <span className="truncate">root - File Manager</span>
                </button>
            </div>

            {/* ═══════════ RIGHT — System Tray & Actions ═══════════ */}
            <div className="flex items-center h-full shrink-0">
                <PanelSeparator />

                {/* Clock — XFCE just shows text, no icon */}
                <div className="h-full flex items-center px-[10px] hover:bg-white/10 transition-colors cursor-default">
                    <span className="text-[#c8c8d0] text-[12px] font-normal">{fakeTime}</span>
                </div>

                <PanelSeparator />

                {/* Notification Area — grouped like XFCE systray plugin */}
                <div className="h-full flex items-center px-[4px] gap-[6px] text-[#9ca3af]">
                    <NotificationIcon size={13} />
                    <VolumeIcon size={13} />
                    <NetworkIcon size={13} />
                    <BatteryIcon size={15} />
                </div>

                <PanelSeparator />

                {/* Action Buttons — XFCE session actions */}
                <div className="h-full flex items-center">
                    <button className="h-full px-[7px] flex items-center hover:bg-white/10 transition-colors text-[#9ca3af]" title="Lock Screen">
                        <LockIcon size={13} />
                    </button>
                    <button className="h-full px-[7px] flex items-center hover:bg-white/10 transition-colors text-[#9ca3af]" title="Log Out">
                        <PowerIcon size={13} />
                    </button>
                </div>
            </div>
        </div>
    )
}
