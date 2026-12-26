import CodeEditor from "./editor"
import { useState } from "react"

const App = () => {
    const [code, setCode] = useState(``)
    const onChangeCode = (newcode) => {
        setCode(newcode)
    }

    return (
        <div>
            <h1>SJP++ IDE</h1>
            <CodeEditor
                value={code}
                onChange={onChangeCode}
            />
        </div>
    )
}

export default App