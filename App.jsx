import CodeEditor from "./editor"
import { useState, useRef, useEffect } from "react"
import SJPP from 'sjpp-lang'

const formatValue = (v) => {
    if (v !== null && typeof v === "object" && v.__sjpp === true) {
        if (Array.isArray(v.value)) return "[" + v.value.map(formatValue).join(", ") + "]"
        if (v.value !== null && typeof v.value === "object") return JSON.stringify(v.value)
        return String(v.value)
    }
    if (Array.isArray(v)) return "[" + v.map(formatValue).join(", ") + "]"
    return String(v)
}

const line = (kind, args) => ({ kind, text: args.map(formatValue).join(" ") })

const lineColor = (kind) => {
    if (kind === "error") return "#ff0000"
    if (kind === "warn") return "#ffff00"
    return undefined
}

const App = () => {
    const [code, setCode] = useState(``)
    const [tab, setTab] = useState("code")
    const [settings, setSettings] = useState({ enableConsole: true, enableScene: true, customConsole: null })
    const [output, setOutput] = useState([])
    const [running, setRunning] = useState(false)

    const keysRef = useRef({ up: false, down: false, left: false, right: false })
    const runningRef = useRef(false)

    useEffect(() => { runningRef.current = running }, [running])

    useEffect(() => {
        const map = {
            ArrowUp: "up", ArrowDown: "down",
            ArrowLeft: "left", ArrowRight: "right"
        }
        const apply = (e, state) => {
            const k = map[e.key]
            if (k === undefined) return false
            keysRef.current[k] = state
            return true
        }
        const onDown = (e) => {
            if (runningRef.current && apply(e, true)) e.preventDefault()
        }
        const onUp = (e) => {
            if (apply(e, false)) e.preventDefault()
        }
        window.addEventListener("keydown", onDown)
        window.addEventListener("keyup", onUp)
        return () => {
            window.removeEventListener("keydown", onDown)
            window.removeEventListener("keyup", onUp)
        }
    }, [])

    const handleRun = async () => {
        const logs = []
        const customConsole = {
            log: (...args) => logs.push(line("plain", args)),
            warn: (...args) => logs.push(line("warn", args)),
            error: (...args) => logs.push(line("error", args))
        }
        setOutput([])
        setRunning(true)
        try {
            await SJPP.run(code, { ...settings, customConsole, keys: keysRef.current })
        } catch (e) {
            const msg = (e && e.message) ? e.message : String(e)
            const type = (e && e.type) ? `${e.type}: ` : "RunError: "
            logs.push({ kind: "error", text: type + msg })
        }
        setRunning(false)
        setOutput(logs)
    }

    return (
        <div>
            <h1>SJP++ IDE</h1>
            <button onClick={() => { setTab("code") }}>Code</button>
            <button onClick={() => { setTab("settings") }}>Settings</button>
            <button onClick={() => { setTab("console") }}>Console</button>
            {(tab === "code") ? <div>
                <CodeEditor
                    code={code}
                    onChange={setCode}
                />
                <button onClick={handleRun} disabled={running}>{running ? "Running..." : "Run!"}</button>
            </div> : (tab === "settings") ? <div>
                <label>
                    <input
                        type="checkbox"
                        checked={settings.enableConsole}
                        onChange={() => setSettings({ ...settings, enableConsole: !settings.enableConsole })}
                    />
                    enableConsole
                </label>
                <br />
                <label>
                    <input
                        type="checkbox"
                        checked={settings.enableScene}
                        onChange={() => setSettings({ ...settings, enableScene: !settings.enableScene })}
                    />
                    enableScene
                </label>
                <br />
                <button onClick={() => { setTab("code") }}>Back</button>
            </div> : (tab === "console") ? <div>
                <pre style={{ whiteSpace: "pre-wrap", fontFamily: "monospace" }}>
                    {output.length > 0
                        ? output.map((l, i) => (
                            <span key={i} style={{ color: lineColor(l.kind), display: "block" }}>{l.text}</span>
                          ))
                        : "Console is empty. Run some code!"}
                </pre>
                <button onClick={() => setOutput([])}>Clear</button>
                <button onClick={handleRun} disabled={running}>{running ? "Running..." : "Run again"}</button>
                <button onClick={() => { setTab("code") }}>Back</button>
            </div> : null}
        </div>
    )
}

export default App