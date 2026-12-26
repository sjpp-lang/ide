import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Editor from "./editor.jsx";

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<h1>SJP++ IDE</h1>
        <Editor />
	</StrictMode>
)