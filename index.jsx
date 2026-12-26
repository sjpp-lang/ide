import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import Editor from "./editor.jsx";
import "./index.css"

const [code, setCode] = useState(``)
const onChangeCode = (newcode) => {
    setCode(newcode)
}

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<h1>SJP++ IDE</h1>
        <Editor
            value={code}
            onChange={onChangeCode}
        />
	</StrictMode>
)