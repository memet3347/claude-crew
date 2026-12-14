---
name: agy
description: Use the Antigravity CLI (agy) to send prompts to Antigravity agents (Gemini, Claude, GPT-OSS models) from the terminal — for a second opinion from another vendor, image generation, or delegating a task. Use when the user asks to do something "via Antigravity", "with agy", "agy ile", "Antigravity üzerinden", to message an Antigravity agent, or to delegate a task to Antigravity.
---

# Antigravity CLI (agy)

## Find the executable
- The command is `agy` (NOT `antigravity`). Check it with `agy --version`.
- Windows default install: `%LOCALAPPDATA%\agy\bin\agy.exe`. Shells opened before the install may not see it on PATH. Call it by full path, or refresh PATH in PowerShell:
  `$env:Path = [Environment]::GetEnvironmentVariable('Path','User') + ';' + [Environment]::GetEnvironmentVariable('Path','Machine')`
- macOS/Linux: `which agy`.
- The Antigravity desktop app is separate and has no CLI. If `agy` is missing, tell the user to install the Antigravity CLI and stop.

## Send a prompt (non-interactive)
Always use print mode. Interactive mode blocks the tool.

```
agy -p "<message>" --print-timeout 120s
```
Give the shell tool a timeout a bit larger than `--print-timeout` (e.g. 150000 ms).

Useful flags:
- `--model <id>`: pick a model (list them with `agy models`)
- `--agent <name>`: target a specific agent (list them with `agy agents`)
- `--project <id|name>`: use a specific Antigravity project
- `-c` / `--continue`: continue the most recent conversation; `--conversation <id>`: resume a specific one
- `--output-format json`: structured output to parse
- `--mode plan|accept-edits|auto`, `--effort low..max`, `--add-dir <dir>`, `--sandbox`

## Rules
- Do NOT pass `--dangerously-skip-permissions` unless the user explicitly asks.
- If the user names a target that is not in `agy agents` or `agy models`, send to the default agent, tell the user that, and ask for the agent/project name or ID.
- The default agent runs in the current working directory, so it can see the project.
- Relay the agent's reply to the user verbatim or summarized.

## Image generation
- Ask in plain language ("Create an image: ..."). agy hands the work to an image subagent, and the first reply often comes back before the image is done ("dispatched...").
- To get the result, send a follow-up: `agy -c -p "Is it done? Write the full path of the file."`.
- Images are saved as JPG under `~/.gemini/antigravity-cli/brain/<conversation-id>/`, not in the folder you ask for. Copying the file yourself afterwards is easier than having agy copy it.
- View the result with the Read tool, then tell the user the path.

## Other subcommands
`agy models`, `agy agents`, `agy mcp ...`, `agy plugin ...`, `agy update`, `agy changelog`, `agy help <sub>`.
