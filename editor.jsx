import { Editor } from '@monaco-editor/react';

const CodeEditor = ({ code = '', language = 'plaintext', theme = 'vs-dark', onChange }) => {
    const handleChange = (newCode) => {
        if (onChange) onChange(newCode)
    }

    return (
        <Editor
            value={code}
            language={language}
            theme={theme}
            onChange={handleChange}
            height="80vh"
            width="100%"
        />
    )
}

export default CodeEditor