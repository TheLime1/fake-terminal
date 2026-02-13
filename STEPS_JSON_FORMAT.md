# Steps JSON Format

This document describes the JSON file format used to import terminal script steps into the God Mode panel.

## Supported Formats

The importer accepts **two formats**: a simple array or a full config object.

---

### Format 1: Simple Array

A flat JSON array of step objects. Each step has a `command` and an `output`.

```json
[
  { "command": "whoami", "output": "root" },
  { "command": "ls", "output": "Desktop  Documents  Downloads" },
  { "command": "cat /etc/hostname", "output": "kali" }
]
```

---

### Format 2: Full Config Object

A JSON object with a `steps` array and optional fields for username, time, and date.
When these optional fields are provided, they will override the current God Mode settings.

```json
{
  "username": "root",
  "hostname": "kali",
  "time": "11:42 PM",
  "date": "Thu 13 Feb",
  "steps": [
    { "command": "whoami", "output": "root" },
    { "command": "uname -a", "output": "Linux kali 6.1.0-kali9-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.27-1kali1 x86_64 GNU/Linux" },
    { "command": "ifconfig eth0", "output": "eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 192.168.1.100  netmask 255.255.255.0  broadcast 192.168.1.255" },
    { "command": "nmap -sV 192.168.1.1", "output": "Starting Nmap 7.94 ( https://nmap.org )\nPORT   STATE SERVICE VERSION\n22/tcp open  ssh     OpenSSH 8.9\n80/tcp open  http    Apache 2.4.54" }
  ]
}
```

---

## Field Reference

### Step Object

| Field     | Type   | Required | Description                                      |
|-----------|--------|----------|--------------------------------------------------|
| `command` | string | Yes      | The terminal command to display (e.g. `ls -la`)  |
| `output`  | string | No       | The expected output shown after the command runs. Supports `\n` for multi-line output. |

### Config Object (Format 2 only)

| Field      | Type     | Required | Description                                          |
|------------|----------|----------|------------------------------------------------------|
| `steps`    | array    | Yes      | Array of step objects (see above)                    |
| `username` | string   | No       | Sets the terminal username (e.g. `root`)             |
| `hostname` | string   | No       | Sets the terminal hostname (e.g. `kali`)             |
| `time`     | string   | No       | Sets the taskbar clock time (e.g. `11:42 PM`)        |
| `date`     | string   | No       | Sets the taskbar clock date (e.g. `Thu 13 Feb`)      |

---

## Rules & Validation

1. **The file must be valid JSON** — if parsing fails, an error alert will be shown.
2. **At least one step is required** — empty arrays are ignored.
3. **`command` is required per step** — steps without a `command` will have an empty prompt.
4. **`output` is optional** — if omitted, no output line will be shown for that step.
5. **Multi-line output** — use `\n` inside the output string for line breaks.
6. **Importing replaces all existing steps** — the current step list is fully overwritten.
7. **Step counter resets to 1** — after import, execution starts from the first step.
8. **Optional config fields are only applied if present** — omitting `username`, `hostname`, `time`, or `date` keeps the current values.

---

## Example Files

### Minimal (just two steps)

```json
[
  { "command": "id", "output": "uid=0(root) gid=0(root) groups=0(root)" },
  { "command": "pwd", "output": "/root" }
]
```

### Full demo scenario

```json
{
  "username": "kali",
  "time": "2:30 AM",
  "date": "Fri 14 Feb",
  "steps": [
    { "command": "sudo su", "output": "" },
    { "command": "whoami", "output": "root" },
    { "command": "nmap -sC -sV 10.10.10.1", "output": "Starting Nmap 7.94SVN\nPORT   STATE SERVICE VERSION\n22/tcp open  ssh     OpenSSH 9.2\n80/tcp open  http    nginx 1.24.0\n443/tcp open  ssl/http nginx 1.24.0" },
    { "command": "gobuster dir -u http://10.10.10.1 -w /usr/share/wordlists/dirb/common.txt", "output": "/admin     (Status: 200) [Size: 1234]\n/login     (Status: 302) [Size: 0]\n/uploads   (Status: 403) [Size: 277]" },
    { "command": "curl -s http://10.10.10.1/admin | head -20", "output": "<!DOCTYPE html>\n<html>\n<head><title>Admin Panel</title></head>\n<body>\n<h1>Welcome to Admin</h1>" }
  ]
}
```
