# Fake Terminal — Kali Linux Terminal Simulator

<p align="center">
  <img src="src/assets/fake_terminal_logo.png" alt="Fake Terminal Logo" width="120" />
</p>

> **Skip the VM. Fake the terminal. Submit the screenshot.**

A pixel-perfect Kali Linux XFCE desktop & terminal simulator built with React + Vite. Designed for students who need to produce terminal screenshots for homework assignments without spinning up an actual virtual machine.

Made by **ESPRIT@ds**

---

## What Is This?

Some assignments require you to show terminal screenshots as proof of running specific commands (e.g., `nmap`, `whoami`, `ifconfig`, etc.). Setting up a full Kali VM just for that is overkill. This project gives you:

- A **realistic Kali Linux XFCE desktop** with wallpaper, taskbar, and desktop icons
- A **fully interactive terminal window** (draggable, resizable, minimizable, maximizable)
- A **God Mode config panel** to script commands and their outputs in advance
- **JSON import/export** so you can prepare your entire scenario ahead of time
- Customizable **username**, **hostname**, **clock time**, and **date**

You type commands in the terminal, and it plays back the pre-configured outputs — making it look exactly like a real Kali session.

---

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/) (recommended) or npm

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/fake-terminal.git
cd fake-terminal
pnpm install
```

### Run

```bash
pnpm dev
```

Open `http://localhost:5173` in your browser. You'll see the Kali desktop with a terminal ready to go.

### Build for Production

```bash
pnpm build
pnpm preview
```

---

## How to Use

### 1. Open God Mode (Config Panel)

Press **`Ctrl + Shift + G`** or click the floating button to open the config panel.

### 2. Configure Your Environment

| Setting      | Description                           | Example      |
| ------------ | ------------------------------------- | ------------ |
| **Username** | The user shown in the terminal prompt | `root`       |
| **Hostname** | The machine name in the prompt        | `kali`       |
| **Time**     | Taskbar clock time                    | `11:42 PM`   |
| **Date**     | Taskbar clock date                    | `Thu 13 Feb` |

### 3. Add Your Command Steps

Each step has two fields:
- **Command** — what you "type" in the terminal (e.g., `nmap -sV 192.168.1.1`)
- **Output** — what the terminal displays after the command runs

Add as many steps as your assignment requires. Use the **+** button to add steps and the trash icon to remove them.

### 4. Execute

Go to the terminal and start pressing **Enter**. Each press executes the next step in order — the command appears as if you typed it, followed by the expected output.

You can also click **Run All** in God Mode to execute every step at once.

### 5. Take Your Screenshot

Once the terminal shows all the commands and outputs you need, take a screenshot. Done — homework submitted.

---

## Using AI to Generate Command JSON Files

Instead of manually typing every command and output, you can **ask an AI (ChatGPT, Copilot, etc.)** to generate the JSON for you. Just describe the commands you need and ask the AI to output them in the JSON format described in [`STEPS_JSON_FORMAT.md`](STEPS_JSON_FORMAT.md).

Give the AI that file as context and describe the commands you need — it will generate a ready-to-use JSON file. Save it as `.json`, then import it into God Mode using the **Import JSON** button or paste it directly from your clipboard.

For the full JSON format reference, supported fields, validation rules, and examples, see [`STEPS_JSON_FORMAT.md`](STEPS_JSON_FORMAT.md).

---

## Features

- **Pixel-perfect Kali XFCE desktop** — wallpaper, taskbar with clock, desktop icons (Trash, File System, Home, Firefox)
- **Draggable & resizable terminal** — behaves like a real window (minimize, maximize, drag, resize from edges/corners)
- **Syntax-highlighted prompt** — commands are colored (blue command name, cyan flags, bold white args)
- **God Mode config panel** — `Ctrl+Shift+G` to toggle; set username, hostname, time, date, and script steps
- **JSON import/export** — upload a `.json` file or paste from clipboard to load entire scenarios
- **Run All** — execute every step at once
- **Step-by-step execution** — press Enter in the terminal to run one command at a time
- **`clear` command** — clears the terminal history (works like the real thing)
- **Drag-to-reorder steps** — rearrange your command sequence in God Mode

---

## Tech Stack

| Tool               | Purpose                 |
| ------------------ | ----------------------- |
| **React 19**       | UI framework            |
| **Vite 7**         | Build tool & dev server |
| **Tailwind CSS 4** | Styling                 |
| **Zustand**        | Global state management |
| **Lucide React**   | Icons                   |

---

## Tips

- **Fullscreen your browser** (`F11`) before taking screenshots for maximum realism
- Use **Format 2 JSON** to set the time/date to match your assignment's expected timestamp
- The `clear` command works in the terminal — use it to clean up before your final screenshot
- **Run All** is useful when you have many steps and just want the final result fast
- Keep your JSON files saved — you can reuse them for similar assignments

---

## License

This project is for educational purposes. Use responsibly.

Made with 🍋 by **ESPRIT@ds**
