const LESSON = {
    letters: "аог",
    wordsCount: 25
}

const ROWS = ['йцукенгшщзчъ', 'фывапролджэ', 'ячсмитьбю']

/* элементы страницы */
const listView = document.getElementById("listView")
const lessonView = document.getElementById("lessonView")
const box = document.getElementById("text")              
const textWindow = box.parentElement                        
const resultEl = document.getElementById("result")
const kb = document.getElementById("kb")

const caret = document.createElement("span")
caret.className = "tt-caret"

const keyEls = {}

/* Элементы которые изменяются */
let text = ""
const chars = []
let i = 0
let started = false
let finished = false
let startTime = 0
let keystrokes = 0
let errors = 0

function buildKeyboard() {
    const addRow = (letters, extra) => {
        const row = document.createElement("div")
        row.className = "kb-row"
        for (const ch of letters) {
            const k = document.createElement("span")
            k.className = "key " + extra
            k.textContent = ch === " " ? "" : ch
            keyEls[ch] = k
            row.append(k)
        }
        kb.append(row)
    }
    ROWS.forEach((r) => addRow(r, ""))
    addRow(" ", "space")
}

/* слова из букв урока */
function makeText() {
    return Array.from({ length: LESSON.wordsCount }, () => {
        const len = 2 + Math.floor(Math.random() * 4)
        return Array.from({ length: len }, () =>
            LESSON.letters[Math.floor(Math.random() * LESSON.letters.length)]
        ).join("")
    }).join(" ")
}


/* перезапуск урока */
function reset() {
    i = 0
    started = false
    keystrokes = 0
    errors = 0
    finished = false
    text = makeText()

    box.querySelectorAll(".ch").forEach((s) => s.remove())
    chars.length = 0

    for (const letter of text) {
        const span = document.createElement("span")
        span.className = "ch"
        span.textContent = letter
        box.append(span)
        chars.push(span)
    }
    box.append(caret)
    box.style.transform = "translateY(0)"

    textWindow.hidden = false
    resultEl.hidden = true

    moveCaret()
    markNextKey()
}

// курсор перед буквой "сме|яться"
function moveCaret() {
    if (!chars.length) return
    const lineHeight = parseFloat(getComputedStyle(box).lineHeight)
    const c = chars[i] || chars[chars.length - 1]
    const x = c.offsetLeft + (chars[i] ? 0 : c.offsetWidth)
    caret.style.transform = `translate(${x}px, ${c.offsetTop}px)`
    const row = Math.round(c.offsetTop / lineHeight)
    box.style.transform = `translateY(${-Math.max(0, row - 1) * lineHeight}px)`
}

function markNextKey() {
    document.querySelector(".key.next")?.classList.remove("next")
    if (text[i]) keyEls[text[i]]?.classList.add("next")
}

/* считаем секудны скорость и точность набора */
function calc() {
    const seconds = (performance.now() - startTime) / 1000
    const correct = chars.slice(0, i).filter((c) => c.classList.contains("ok")).length
    const wpm = Math.round(correct / 5 / (Math.max(seconds, 1) / 60))
    const acc = keystrokes ? Math.round((keystrokes - errors) / keystrokes * 100) : 100
    return { seconds, wpm, acc }
}

/* конец, результат */
function finish() {
    finished = true
    const { seconds, wpm, acc } = calc()

    document.getElementById("rWpm").textContent = wpm
    document.getElementById("rAcc").textContent = acc + "%"
    document.getElementById("rErr").textContent = errors
    document.getElementById("rTime").textContent = Math.round(seconds) + "с"

    textWindow.hidden = true
    resultEl.hidden = false
}

/* перехват и ввод текста */
document.addEventListener("keydown", (e) => {
    if (lessonView.hidden || finished) return
    if (e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === "Backspace") {
        if (i > 0) {
            i--
            chars[i].classList.remove("ok", "bad")
            moveCaret()
            markNextKey()
        }
        return
    }
    if (e.key.length !== 1) return
    e.preventDefault()

    if (!started) {
        started = true
        startTime = performance.now()
    }
    keystrokes++

    if (e.key.toLowerCase() === text[i]) {
        chars[i].classList.add("ok")
    } else {
        chars[i].classList.add("bad")
        errors++
    }
    i++
    moveCaret()
    markNextKey()
    if (i >= text.length) finish()
})

/* кнопки */
document.getElementById("openBtn").addEventListener("click", (e) => {
    e.currentTarget.blur()
    listView.hidden = true
    lessonView.hidden = false
    reset()
})

document.getElementById("backBtn").addEventListener("click", (e) => {
    e.currentTarget.blur()
    lessonView.hidden = true
    listView.hidden = false
})

document.getElementById("againBtn").addEventListener("click", (e) => {
    e.currentTarget.blur()
    reset()
})

window.addEventListener("resize", moveCaret)

buildKeyboard()