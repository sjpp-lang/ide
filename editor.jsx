import React, { useState } from 'react';
import { Editor } from '@monaco-editor/react';

const CodeEditor = ({ code = '', language = 'javascript', theme = 'vs-dark', onChange }) => {
    const [value, setValue] = useState(code)

    const handleChange = (newCode) => {
        setValue(newCode)
        if (onChange) onChange('code', newCode)
    }

    return (
        <Editor
            value={value}
            language={language}
            theme={theme}
            onChange={handleChange}
            height="80vh"
            width="100%"
        />
    )
}

export default CodeEditor