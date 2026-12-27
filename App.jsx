import CodeEditor from "./editor"
import { useState } from "react"
import SJPP from 'sjpp-lang'

const App = () => {
    const [code, setCode] = useState(``)
    const [tab, setTab] = useState("code")
    const [settings, setSettings] = useState({ enableConsole: true, enableScene: true, customConsole: null })

    const handleRun = async () => {
        try {
            await SJPP.run(code, settings)
        } catch (e) {
            console.error("RunError:", e)
        }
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
                <button onClick={handleRun}>Run!</button>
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
            </div> : (tab === "console") ? <div></div> : null}
        </div>
    )
}

export default App