import { Editor } from '@monaco-editor/react';
import SJPP from 'sjpp-lang';

const syntax = SJPP.parser.syntax

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const unanchor = (re) => re.source.replace(/^\^/, "").replace(/\$$/, "")

const wordRule = (list) => new RegExp(`\\b(?:${list.map(esc).join("|")})\\b`)

const notWords = syntax.notKeywords.filter(k => /[A-Za-z]/.test(k))

const importRule = new RegExp(`(?:${[syntax.installTitle, syntax.importTitle].map(esc).join("|")})\\b`)

const commentRule = new RegExp(`(?:${syntax.comments.map(esc).join("|")}).*$`)

const typeWords = syntax.varCreatesSorted

const keywordWords = [
    ...syntax.funcCreatesSorted,
    ...syntax.ifKeywordsSorted,
    ...syntax.elseKeywordsSorted,
    ...syntax.whileKeywordsSorted,
    ...syntax.forKeywordsSorted,
    ...syntax.breakKeywordsSorted,
    ...syntax.continueKeywordsSorted,
    ...syntax.returnKeywordsSorted,
    ...syntax.eventKeywordsSorted,
    ...syntax.sendKeywordsSorted,
    ...notWords,
    syntax.repeatKeyword,
    syntax.switchKeyword,
    syntax.caseKeyword,
    syntax.asTitle,
    syntax.fromTitle,
    "foreach", "try", "catch", "throw", "class", "new", "this", "true", "false"
]

const sjppLanguageDef = {
    tokenizer: {
        root: [
            [importRule, 'keyword'],
            [commentRule, 'comment'],
            [/"(?:\\.|[^"\\])*"/, 'string'],
            [/'(?:\\.|[^'\\])*'/, 'string'],
            [wordRule(typeWords), 'type'],
            [wordRule(keywordWords), 'keyword'],
            [wordRule(Object.keys(syntax.mathSyms)), 'operator'],
            [new RegExp(unanchor(syntax.numRegex)), 'number'],
            [/#(?! )/, 'type'],
            [/[{}()[\]]/, '@brackets'],
            [/[+\-*/%<>=!&|]+/, 'operator'],
            [new RegExp(unanchor(syntax.varsNames)), 'identifier']
        ]
    }
}

const sjppLanguageConfiguration = {
    comments: { lineComment: '//', blockComment: null },
    brackets: [
        ['{', '}'],
        ['[', ']'],
        ['(', ')']
    ],
    autoClosingPairs: [
        { open: '"', close: '"' },
        { open: "'", close: "'" },
        { open: '{', close: '}' },
        { open: '[', close: ']' },
        { open: '(', close: ')' }
    ],
    surroundingPairs: [
        { open: '"', close: '"' },
        { open: "'", close: "'" },
        { open: '{', close: '}' },
        { open: '[', close: ']' },
        { open: '(', close: ')' }
    ],
    indentationRules: {
        increaseIndentPattern: new RegExp('\\{[^}]*$'),
        decreaseIndentPattern: new RegExp('^\\s*\\}')
    }
}

const registerSjpp = (monaco) => {
    monaco.languages.register({ id: 'sjpp' })
    monaco.languages.setMonarchTokensProvider('sjpp', sjppLanguageDef)
    monaco.languages.setLanguageConfiguration('sjpp', sjppLanguageConfiguration)

    const currentTheme = monaco.editor.getTheme()
    monaco.editor.setTheme(currentTheme)
}

const CodeEditor = ({ code = '', language = 'sjpp', theme = 'vs-dark', onChange }) => {
    const handleChange = (newCode) => {
        if (onChange) onChange(newCode)
    }

    return (
        <Editor
            value={code}
            language={language}
            theme={theme}
            onChange={handleChange}
            beforeMount={registerSjpp}
            height="80vh"
            width="100%"
        />
    )
}

export default CodeEditor