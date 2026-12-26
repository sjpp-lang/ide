import CodeEditor from "./editor"
import { useState } from "react"
import SJPP from 'sjpp-lang';

const App = () => {
    const [code, setCode] = useState(``)
    const [tab, setTab] = useState("code")
    const [settings, setSettings] = useState({ enableConsole: true, customConsole: null })

    return (
        <div>
            <h1>SJP++ IDE</h1>
            <button onClick={() => { setTab("code") }}>Code</button>
            <button onClick={() => { setTab("settings") }}>Settings</button>
            {(tab === "code") ? <div>
                <CodeEditor
                    code={code}
                    onChange={setCode}
                />
                <button onClick={() => { SJPP.run(code, settings) }}>Run!</button>
            </div> : (tab === "settings") ? <div>
                {settings.enableConsole ? <input type="checkbox" id="enableConsole" name="enableConsole" checked /> : <input type="checkbox" id="enableConsole" name="enableConsole" />}enableConsole?
                <button onClick={() => { setSettings({ enableConsole: document.getElementById("enableConsole").checked, customConsole: null }) }}>Save</button>
            </div> : null}
        </div>
    )
}

export default App
