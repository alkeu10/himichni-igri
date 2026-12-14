const wordList = [
  "ВОДОРОД", "ХЕЛИЙ", "ЛИТИЙ", "БЕРИЛИЙ", "БОР", "ВЪГЛЕРОД", "АЗОТ", "КИСЛОРОД", "ФЛУОР", "НЕОН",
  "НАТРИЙ", "МАГНЕЗИЙ", "АЛУМИНИЙ", "СИЛИЦИЙ", "ФОСФОР", "СЯРА", "ХЛОР", "АРГОН", "КАЛИЙ", "КАЛЦИЙ",
  "СКАНДИЙ", "ТИТАН", "ВАНАДИЙ", "ХРОМ", "МАНГАН", "ЖЕЛЯЗО", "КОБАЛТ", "НИКЕЛ", "МЕД", "ЦИНК",
  "ГАЛИЙ", "ГЕРМАНИЙ", "АРСЕН", "СЕЛЕН", "БРОМ", "КРИПТОН", "РУБИДИЙ", "СТРОНЦИЙ", "ИТРИЙ", "ЦИРКОНИЙ",
  "НИОБИЙ", "МОЛИБДЕН", "ТЕХНЕЦИЙ", "РУТЕНИЙ", "РОДИЙ", "ПАЛАДИЙ", "СРЕБРО", "КАДМИЙ", "ИНДИЙ", "КАЛАЙ",
  "АНТИМОН", "ТЕЛУР", "ЙОД", "КСЕНОН", "ЦЕЗИЙ", "БАРИЙ", "ЛАНТАН", "ЦЕРИЙ", "ПРАЗЕОДИМ", "НЕОДИМ",
  "ПРОМЕТИЙ", "САМАРИЙ", "ЕВРОПИЙ", "ГАДОЛИНИЙ", "ТЕРБИЙ", "ДИСПРОЗИЙ", "ХОЛМИЙ", "ЕРБИЙ", "ТУЛИЙ", "ИТЕРБИЙ",
  "ЛУТЕЦИЙ", "ХАФНИЙ", "ТАНТАЛ", "ВОЛФРАМ", "РЕНИЙ", "ОСМИЙ", "ИРИДИЙ", "ПЛАТИНА", "ЗЛАТО", "ЖИВАК",
  "ТАЛИЙ", "ОЛОВО", "ВИСМУТ", "ПОЛОНИЙ", "АСТАТ", "РАДОН", "ФРАНЦИЙ", "РАДИЙ", "АКТИНИЙ", "ТОРИЙ",
  "ПРОТАКТИНИЙ", "УРАН", "НЕПТУНИЙ", "ПЛУТОНИЙ", "АМЕРИЦИЙ", "КЮРИЙ", "БЕРКЛИЙ", "КАЛИФОРНИЙ", "АЙНЩАЙНИЙ", "ФЕРМИЙ",

  // Органични съединения и групи
  "МЕТАН", "ЕТАН", "ПРОПАН", "БУТАН", "ПЕНТАН", "ХЕКСАН", "ХЕПТАН", "ОКТАН", "НОНАН", "ДЕКАН",
  "ЕТИЛЕН", "АЦЕТИЛЕН", "БЕНЗЕН", "ТОЛУЕН", "КСИЛЕН", "ФЕНОЛ", "АНИЛИН", "ЕТАНОЛ", "МЕТАНОЛ", "АЦЕТОН",
  "ГЛИЦЕРИН", "ЕТЕР", "ЕСТЕР", "АЛДЕХИД", "КЕТОН", "КИСЕЛИНА", "АМИД", "АМИН", "НИТРИЛ", "ТИОЛ",
  "ГЛЮКОЗА", "ФРУКТОЗА", "ЗАХАРОЗА", "ЛАКТОЗА", "МАЛТОЗА", "НИШЕСТЕ", "ЦЕЛУЛОЗА", "ГЛИКОГЕН", "ХИТИН", "ЛИПИД",
  "ПРОТЕИН", "АМИНОКИСЕЛИНА", "ПЕПТИД", "ЕНЗИМ", "ХОРМОН", "ВИТАМИН", "НУКЛЕОТИД", "ДНК", "РНК", "АТФ",

  // Процеси и понятия
  "ОКИСЛЕНИЕ", "РЕДУКЦИЯ", "ЕЛЕКТРОЛИЗА", "ДИСТИЛАЦИЯ", "СУБЛИМАЦИЯ", "КОНДЕНЗАЦИЯ", "ИЗПАРЕНИЕ", "КРИСТАЛИЗАЦИЯ", "ФИЛТРАЦИЯ", "СЕДИМЕНТАЦИЯ",
  "ДИФУЗИЯ", "ОСМОЗА", "АДСОРБЦИЯ", "АБСОРБЦИЯ", "КАТАЛИЗА", "ИНХИБИЦИЯ", "ТИТРУВАНЕ", "НЕЙТРАЛИЗАЦИЯ", "ХИДРОЛИЗА", "ПОЛИМЕРИЗАЦИЯ",
  "ВАЛЕНТНОСТ", "ЕЛЕКТРООТРИЦАТЕЛНОСТ", "ИЗОТОП", "АЛОТРОПИЯ", "ИЗОМЕРИЯ", "ХИБРИДИЗАЦИЯ", "ЕНТАЛПИЯ", "ЕНТРОПИЯ", "РАДИОАКТИВНОСТ", "ПОЛУРАЗПАД",
  "МОЛЯРНОСТ", "КОНЦЕНТРАЦИЯ", "НАСИТЕНОСТ", "РАЗТВОРИМОСТ", "УТАЙКА", "КОЛОИД", "ЕГЗОТЕРМИЧНА", "ЕНДОТЕРМИЧНА", "РЕАКТИВ", "ИНДИКАТОР",

  // Лаборатория и техника
  "ЕПРУВЕТКА", "КОЛБА", "МЕНЗУРА", "ПИПЕТА", "БЮРЕТА", "ФУНИЯ", "ДИСИКАТОР", "АВТОКЛАВ", "ЦЕНТРИФУГА", "МИКРОСКОП",
  "СПЕКТРОМЕТЪР", "ХРОМАТОГРАФ", "РЕФРАКТОМЕТЪР", "ВЕЗНА", "ГОРЕЛКА", "СТАТИВ", "ТЕРМОМЕТЪР", "МАГНИТНА", "БЪРКАЛКА", "ТИГЕЛ",

  // Минерали и обща химия
  "КВАРЦ", "ПИРИТ", "МАЛАХИТ", "ХЕМАТИТ", "БОКСИТ", "ГИПС", "ВАРОВИК", "МРАМОР", "ГРАФИТ", "ДИАМАНТ",
  "КОРУНД", "САПФИР", "РУБИН", "АМЕТИСТ", "ФЛУОРИТ", "АПАТИТ", "ТАЛК", "ПОЛЕВ", "ШПАТ", "СЛЮДА",
  "СПЛАВ", "СТОМАНА", "БРОНЗ", "МЕСИНГ", "АМАЛГАМА", "НЕФТ", "БЕНЗИН", "КЕРОСИН", "ПАРАФИН", "БИТУМ",
  "САПУН", "ДЕТЕРГЕНТ", "ПОЛИМЕР", "ПЛАСТМАСА", "КАУЧУК", "ТЕФЛОН", "НАЙЛОН", "КЕВЛАР", "КОЛОФОН", "БАЛСАМ",

  // Учени
  "МЕНДЕЛЕЕВ", "ЛАВОАЗИЕ", "ДАЛТОН", "РЪДЪРФОРД", "БОР", "КЮРИ", "АВОГАДРО", "ЛЕ ШАТЕЛИЕ", "ПАУЛИ", "ХАЙЗЕНБЕРГ",

  // Нови думи за портфолио версията
  "СТЕХИОМЕТРИЯ", "ЕЛЕКТРОЛИТ", "КАТИОН", "АНИОН", "КОВАЛЕНТНА", "ЙОННА", "ВОДОРОДНА", "РЕДОКС", "АКТИВАЦИЯ", "РАВНОВЕСИЕ",
  "БУФЕР", "КОМПЛЕКС", "ЛИГАНД", "ХЕЛАТ", "СОЛВАТАЦИЯ", "ПИРОЛИЗА", "КРЕКИНГ", "РИФОРМИНГ", "ФРАКЦИЯ", "АЗЕОТРОП",
  "МОНОМЕР", "КОПОЛИМЕР", "ВУЛКАНИЗАЦИЯ", "САПОНИФИКАЦИЯ", "ЕСТЕРИФИКАЦИЯ", "НИТРИРАНЕ", "СУЛФИРАНЕ", "ХАЛОГЕНИРАНЕ", "ХИДРИРАНЕ", "ДЕХИДРИРАНЕ",
  "ПАРАДЕХИД", "ЦИКЛОХЕКСАН", "НАФТАЛИН", "АНТРАЦЕН", "ПИРИДИН", "ПИРОЛ", "ФУРАН", "ТИОФЕН", "КАРБОКСИЛ", "ХИДРОКСИЛ"
];

const hangmanParts = ['g-base', 'g-pole', 'g-beam', 'g-rope', 'head', 'body', 'l-arm', 'r-arm', 'l-leg', 'r-leg'];
const maxMistakes = hangmanParts.length;
const alphabet = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЬЮЯ".split("");

let selectedWord = "";
let guessedLetters = new Set();
let mistakes = 0;
let isGameFinished = false;

const wordDisplay = document.getElementById('word-display');
const keyboard = document.getElementById('keyboard');
const keyButtons = new Map();

function initGame() {
    const rawWord = wordList[Math.floor(Math.random() * wordList.length)].toUpperCase();
    selectedWord = rawWord.replace(/[^А-Я]/g, "");
    guessedLetters = new Set();
    mistakes = 0;
    isGameFinished = false;
    keyButtons.clear();

    document.getElementById('game-modal').classList.remove('open');
    document.querySelectorAll('.part').forEach((p) => p.classList.remove('show'));

    wordDisplay.innerHTML = "";
    selectedWord.split("").forEach(() => {
        const slot = document.createElement('div');
        slot.className = 'letter-slot';

        const letterSpan = document.createElement('span');
        letterSpan.className = 'letter-text';

        const underline = document.createElement('div');
        underline.className = 'underline';

        slot.appendChild(letterSpan);
        slot.appendChild(underline);
        wordDisplay.appendChild(slot);
    });

    keyboard.innerHTML = "";
    alphabet.forEach((letter) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = letter;
        btn.className = 'key';
        btn.addEventListener('click', () => handleGuess(letter));
        keyboard.appendChild(btn);
        keyButtons.set(letter, btn);
    });
}

function handleGuess(letter) {
    if (isGameFinished || guessedLetters.has(letter) || !alphabet.includes(letter)) return;
    guessedLetters.add(letter);

    const button = keyButtons.get(letter);
    if (button) {
        button.disabled = true;
    }

    if (selectedWord.includes(letter)) {
        if (button) button.classList.add('correct');
        updateWordDisplay(letter);
        checkWin();
    } else {
        if (button) button.classList.add('wrong');
        showNextPart();
        mistakes++;
        if (mistakes >= maxMistakes) {
            isGameFinished = true;
            setTimeout(() => showEndGameModal(false), 450);
        }
    }
}

function updateWordDisplay(letter) {
    const slots = document.querySelectorAll('.letter-text');
    selectedWord.split("").forEach((char, index) => {
        if (char === letter && slots[index]) {
            slots[index].textContent = char;
            slots[index].classList.add('visible');
        }
    });
}

function showNextPart() {
    if (mistakes < hangmanParts.length) {
        const partEl = document.getElementById(hangmanParts[mistakes]);
        if (partEl) partEl.classList.add('show');
    }
}

function showEndGameModal(won) {
    const modal = document.getElementById('game-modal');
    const title = document.getElementById('modal-title');
    const message = document.getElementById('modal-message');

    title.textContent = won ? "ПОБЕДА!" : "КРАЙ НА ИГРАТА!";
    message.textContent = won
        ? `Познахте думата: ${selectedWord}`
        : `Думата беше: ${selectedWord}`;
    modal.classList.add('open');
}

function checkWin() {
    const visibleLetters = document.querySelectorAll('.letter-text.visible').length;
    if (visibleLetters === selectedWord.length && selectedWord.length > 0) {
        isGameFinished = true;
        setTimeout(() => showEndGameModal(true), 450);
    }
}

// Physical keyboard support (Cyrillic)
document.addEventListener('keydown', (e) => {
    const infoModal = document.getElementById('info-modal');
    if (infoModal.classList.contains('open')) {
        if (e.key === 'Escape') infoModal.classList.remove('open');
        return;
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const upperKey = e.key.toUpperCase();
    if (alphabet.includes(upperKey)) {
        e.preventDefault();
        handleGuess(upperKey);
    }
});

// Info & Replay listeners
document.getElementById('info-btn').addEventListener('click', () => {
    document.getElementById('info-modal').classList.add('open');
});

document.getElementById('close-info-btn').addEventListener('click', () => {
    document.getElementById('info-modal').classList.remove('open');
});

document.getElementById('replay-btn').addEventListener('click', initGame);

initGame();