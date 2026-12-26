import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import Editor from "./editor.jsx";

const [code, setCode] = new State(``)
const onChangeCode = (code) => {}

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<h1>SJP++ IDE</h1>
        <Editor
            value={code}
            onChange={onChangeCode}
        />
	</StrictMode>
)