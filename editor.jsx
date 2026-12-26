import { Editor } from '@monaco-editor/react';
import SJPP from 'sjpp-lang';

const syntax = SJPP.parser.syntax

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const wordRule = (list) => new RegExp(`\\b(?:${list.map(esc).join("|")})\\b`)
const unanchor = (re) => re.source.replace(/^\^/, "").replace(/\$$/, "")

// notKeywords содержит и слова ("not"), и символ ("!") — слова в keywords, символ уйдёт в operator
const notWords = syntax.notKeywords.filter(k => /[A-Za-z]/.test(k))

// ключевые слова импортов начинаются с # — им \b перед # не нужен, сам # несловесный
const importRule = new RegExp(`(?:${[syntax.installTitle, syntax.importTitle].map(esc).join("|")})\\b`)

// комментарии из syntax.comments: маркер ("// " и "# ") + всё до конца строки.
// "# " требует пробел, поэтому "#import" и "#private" комментарием не подсветятся — как и в парсере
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
    // в syntax.js нет (как и в токенизаторе) — зашито вручную с обеих сторон:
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

const registerSjpp = (monaco) => {
    monaco.languages.register({ id: 'sjpp' })
    monaco.languages.setMonarchLanguage('sjpp', sjppLanguageDef)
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