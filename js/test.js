/* Данные */
const words = ["смеяться", "дорога", "вино", "готовый", "письмо", "мозг", "кроме", "пока", "вопрос", "сторона", "доктор",
    "встретить", "синий", "мокрый", "с", "когда", "счёт", "судить", "найти", "большой", "счастье", "пришлый",
    "хватить", "ваш", "простой", "ли", "порядок", "хватать", "об", "действительно", "движение", "ждать", "передать",
    "спать", "отдать", "слава", "счастливый", "даже", "зеркало", "более", "кресло", "будто",
    "государство", "простить", "этаж", "стул", "колоть", "золотой", "слушать", "чуть", "пахнуть", "неожиданно", "сердце",
    "поехать", "да", "мужик", "сквозь", "кстати", "отсюда", "открыть", "собака", "никто", "исчезнуть", "тихо", "следовать",
    "про", "нельзя", "принимать", "чтоб", "нет", "милый", "старик", "прямо", "дух", "главный", "часть", "быть", "никакой",
    "общий", "они", "пора", "прислать", "пример", "дорогой", "положить", "медленно", "любить", "где", "сильный", "художник",
    "рассказ", "у", "правда", "господин", "хекслет", "колледж", "лучший", "являться", "план", "преподаватель", "аналогично",
    "супер", "заниматься", "острый", "голубой", "получиться", "комната", "ветер", "облако", "тишина", "время", "ключ", "окно", "лето", "звезда", 
    "берег", "огонь", "книга", "голос", "утро", "тень", "камень", "дерево", 
    "музыка", "город", "свет", "ночь", "поезд", "письменный", "глубокий", "чистый", 
    "быстрый", "холодный", "теплый", "высокий", "далекий", "близкий", "старый", "новый", 
    "веселый", "грустный", "смелый", "умный", "бежать", "думать", "писать", "читать", 
    "смотреть", "видеть", "слышать", "говорить", "молчать", "идти", "лететь", "плыть", 
    "строить", "ломать", "искать", "терять", "помнить", "забыть", "верить", "знать", 
    "понимать", "решать", "менять", "расти", "падать", "вставать", "дышать", "жить", 
    "мечтать", "создавать", "творить", "изучать", "играть", "петь", "танцевать", "рисовать", 
    "готовить", "покупать", "продавать", "дарить", "брать", "держать", "бросать", "ловить"]

const quotes = [
    "без труда не вытянешь и рыбку из пруда",
    "семь раз отмерь один раз отрежь",
    "тише едешь дальше будешь",
    "что посеешь то и пожнешь",
    "век живи век учись",
    "делу время потехе час",
    "волков бояться в лес не ходить",
    "не все то золото что блестит",
    "под лежачий камень вода не течет",
    "слово не воробей вылетит не поймаешь",
    "глаза боятся а руки делают",
    "поспешишь людей насмешишь",
    "кто не рискует тот не пьет шампанского",
    "утро вечера мудренее",
    "в гостях хорошо а дома лучше",
    "старый друг лучше новых двух",
    "не имей сто рублей а имей сто друзей",
    "яблоко от яблони недалеко падает",
    "цыплят по осени считают",
    "терпение и труд все перетрут",
    "любишь кататься люби и саночки возить",
    "на вкус и цвет товарищей нет",
    "в тихом омуте черти водятся",
    "один в поле не воин",
    "ложка дегтя в бочке меда",
    "нет дыма без огня",
    "куй железо пока горячо",
    "первый блин комом",
    "баба с возу кобыле легче",
    "не плюй в колодец пригодится воды напиться",
    "шило в мешке не утаишь",
    "дорога ложка к обеду",
    "на безрыбье и рак рыба",
    "за двумя зайцами погонишься ни одного не поймаешь",
    "мал золотник да дорог",
    "не рой другому яму сам в нее попадешь",
    "своя рубашка ближе к телу",
    "встречают по одежке провожают по уму",
    "кашу маслом не испортишь",
    "бесплатный сыр бывает только в мышеловке",
    "лучше синица в руках чем журавль в небе",
    "краткость сестра таланта",
    "знание сила",
    "время деньги",
    "человек человеку волк",
    "истина рождается в споре",
    "повторение мать учения",
    "ученье свет а неученье тьма",
    "тяжело в учении легко в бою",
    "сам погибай а товарища выручай",
    "пуля дура штык молодец",
    "не так страшен черт как его малюют",
    "назвался груздем полезай в кузов",
    "с кем поведешься от того и наберешься",
    "скажи мне кто твой друг и я скажу кто ты",
    "не откладывай на завтра то что можно сделать сегодня",
    "аппетит приходит во время еды",
    "все тайное становится явным",
    "после драки кулаками не машут",
    "слезами горю не поможешь",
    "москва не сразу строилась",
    "дареному коню в зубы не смотрят",
    "из песни слов не выкинешь",
    "на чужой каравай рот не разевай",
    "обжегшись на молоке дуешь на воду",
    "от добра добра не ищут",
    "рыбак рыбака видит издалека",
    "сколько волка ни корми он все в лес смотрит",
    "собака на сене",
    "у страха глаза велики",
    "чем дальше в лес тем больше дров",
    "чужая душа потемки",
    "язык до киева доведет",
    "береги платье снову а честь смолоду",
    "взялся за гуж не говори что не дюж",
    "где тонко там и рвется",
    "горбатого могила исправит",
    "два сапога пара",
    "доброе слово и кошке приятно",
    "дуракам закон не писан",
    "если бы да кабы во рту росли грибы",
    "запретный плод сладок",
    "и волки сыты и овцы целы",
    "из грязи в князи",
    "каждый кулик свое болото хвалит",
    "как аукнется так и откликнется",
    "клин клином вышибают",
    "когда рак на горе свистнет",
    "кто рано встает тому бог подает",
    "лед тронулся господа присяжные заседатели",
    "лиха беда начало",
    "лучше поздно чем никогда",
    "медвежья услуга",
    "на ловца и зверь бежит",
    "на ошибках учатся",
    "не было бы счастья да несчастье помогло",
    "не в свои сани не садись",
    "нет худа без добра",
    "одна голова хорошо а две лучше",
    "от любви до ненависти один шаг",
    "пальцем в небо",
    "по одежке протягивай ножки",
    "пришла беда отворяй ворота",
    "пуганая ворона куста боится"
];


/* элементы страницы */
const box = document.getElementById("text") /* блок с буквами */
const modeBtns = document.querySelectorAll("[data-mode]") /* кнопки слова, цитаты */
const countBtns = document.querySelectorAll("[data-value]") /* кнопки 10,25,50,100 */
const restartBtn = document.querySelector(".tt-restart")
const textWindow = box.parentElement
const resultEl = document.getElementById("result")

// курсор перед буквой "сме|яться"
const caret = document.createElement("span");
caret.className = "tt-caret";

const keyEls = {};
document.querySelectorAll(".key[data-k]").forEach((k) => (keyEls[k.dataset.k] = k))

/* Элементы которые изменяются */
let mode = "words"
let count = 25;
let text = ""
const chars = []
let i = 0
let finished = false
let started = false
let startTime = 0
let timerId = null
let keystrokes = 0
let errors = 0

/* Количество случайных слов */
function randomText(n) {
    return Array.from({length: n}, () =>
        words[Math.floor(Math.random() * words.length)]
).join(" ")
}

/* Текст слова или цитаты */

function makeText() {
    if (mode === "quotes") {
        return randomQuotes(3)
    }
    return randomText(count)
}

/* случайные цитаты */
function randomQuotes(n) {
    const pool = [...quotes]
    const result = []
    for (let k = 0; k < n && pool.length; k++) {
        const idx = Math.floor(Math.random() * pool.length)
        result.push(pool.splice(idx, 1)[0])
    }
    return result.join(" ")
}

/* перезапуск текста */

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
/* функция для отслеживания, ставит | перед буквой которую нужно напечатать */
function moveCaret(){
    const lineHeight = parseFloat(getComputedStyle(box).lineHeight)
    const c = chars[i] || chars[chars.length - 1]
    const x = c.offsetLeft + (chars[i] ? 0 : c.offsetWidth)
    caret.style.transform = `translate(${x}px, ${c.offsetTop}px)`
    const row = Math.round(c.offsetTop / lineHeight)
    box.style.transform = `translateY(${-Math.max(0, row - 1) * lineHeight}px)`
}

function markNextKey(){
    document.querySelector(".key.next")?.classList.remove("next")
    if (text[i]) keyEls[text[i]]?.classList.add("next")
}

/* первое нажатие, запоминание время и запуск обнавление цифр */

function start() {
    started = true
    startTime = performance.now()
}

/* считаем секудны скорость и точность набора */
function calc() {
    const seconds = (performance.now() - startTime) / 1000
    const correct = chars.slice(0, i).filter((c) => c.classList.contains("ok")).length
    const wpm = Math.round(correct / 5 / (Math.max(seconds, 1) / 60))
    const acc = keystrokes ? Math.round((keystrokes - errors) / keystrokes * 100) : 100
    return { seconds, wpm, acc }
}

/* остановка таймера и результат */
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
    if(finished) return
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
    if(!started) start()
        keystrokes++
    if(e.key.toLowerCase() === text[i]) {
        chars[i].classList.add("ok")
    }else {
        chars[i].classList.add("bad")
        errors++
    }
    i++
    moveCaret()
    markNextKey()
    if(i >= text.length) finish()
})

/* слова или цитаты */
modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        mode = btn.dataset.mode
        modeBtns.forEach((b) => b.classList.toggle("is-on", b === btn))
        countBtns.forEach((b) => (b.disabled = mode === "quotes"))
        btn.blur()
        reset()
    })
})

/* выбор сколько слов */
countBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        count = Number(btn.dataset.value)
        countBtns.forEach((b) => b.classList.toggle("is-on", b === btn))
        btn.blur()
        reset()
    })
})

/* кнопка рестарта */
restartBtn.addEventListener("click", () => {
    restartBtn.blur()
    reset()
})

window.addEventListener("resize", moveCaret)

reset()

