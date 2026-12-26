import CodeEditor from "./editor"
import { useState } from "react"

const App = () => {
    const [code, setCode] = useState(``)

    return (
        <div>
            <h1>SJP++ IDE</h1>
            <CodeEditor
                code={code}
                onChange={setCode}
            />
        </div>
    )
}

export default App