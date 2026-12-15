const rawWordList = [
  "АРГОН", "АРСЕН", "АСТАТ", "БАРИЙ", "БЕРИЛ", "БОРАТ", "БРОМИ", "БУТАН", "ВАНАД", "ГАЛИЙ",
  "ГЕЛИЙ", "ДЕКАН", "ЕТАНО", "ЕТЕРИ", "ИНДИЙ", "ИТРИЙ", "КАЛАЙ", "КАЛИЙ", "КЕТОН", "КЮРИЙ",
  "ЛИТИЙ", "НИКЕЛ", "ОСМИЙ", "РАДИЙ", "РАДОН", "РОДИЙ", "СЕЛЕН", "ТАЛИЙ", "ТИТАН", "ТОРИЙ",
  "ТУЛИЙ", "ЦЕЗИЙ", "ЦЕРИЙ", "ОКСИД", "ЙОНЕН", "БАЗЕН", "ГАЗОВ", "МЕТАЛ", "АКТИВ", "ТЕЧЕН",
  "ФИЛТР", "ФУНИЯ", "БЮРЕТ", "ЕМАЙЛ", "ЛАЗЕР", "ОЗОНА", "ПИРИТ", "ГИПСА", "АХАТА",
  "НЕОНА", "БОРЕН", "ЙОДНА", "ВОДЕН", "ПАРЕН", "КВАРЦ", "ХАЛИТ", "СПЛАВ", "СПИРТ", "МОЛАР",
  "ТОПЪЛ", "СУХИЯ", "ЧИСТА", "ХИРАЛ", "МОЛЕН", "КИСЕЛ", "СУЛФО", "НИТРО", "ХИДРО", "ЕСТЕР",
  "АМИНО", "ТИОЛО", "ПИРОЛ", "ФУРАН", "ЕНОЛИ", "ТИТРА", "МАГМА", "ОПАЛА", "КУПРИ", "РУБИН",
  "ФЛУОР", "СЯРАТ", "УРАНА", "КОЛБА", "ТИГЕЛ", "ПИПЕТ", "АМИДИ", "ПЕПТИ", "ЛИПИД",
  "ХИТИН", "АЦЕТО", "ФЕНОЛ", "АНИЛИ", "КСИЛЕ", "ТОЛУЕ", "БЕНЗЕ", "ГЛИКО", "ГЛЮКО", "АЛКАН",
  "АЛКЕН", "АЛКИН", "ДИОНИ", "ФОСФО", "БРОМА", "МЕДТА", "ЦИНКА", "ХЛОРА", "ЖЕЛЯЗ", "ЗЛАТО",
  "ОЛОВО", "ПЛАТИ", "МАНГА", "КОБАЛ", "МЕДЕН", "БОРНИ", "ЙОДЕН", "АРЕНА", "СОЛЕН",
  "АЛУМИ", "ОКИСЛ", "РЕДУЦ", "КРИПТ", "КСЕНО", "РАДИО", "АЛКАЛ", "АТОМА", "ХИМИЯ", 

  // Нови 5-буквени химични думи
  "АНОДИ", "КАТОД", "РЕДОК", "АМИНИ", "ЕНОЛА", "ХЕЛАТ", "СОЛИД", "ФАЗАТ", "ДИОЛА", "ТРИОЛ",
  "НИТРА", "ХЛОРИ", "СУЛФА", "КАРБО", "ЦИКЛО", "ПОЛИМ", "МОНОМ", "КАТАЛ", "ИНХИБ", "ЕТАНА",
  "МЕТАН", "ПРОПА", "ХЕКСА", "ХЕПТА", "ОКТАН", "НОНАН", "ЕТИЛЕ", "АЦЕТИ", "ФЕНОЛ", "ЕСТРИ",
  "АТОМИ", "ЙОНИТ", "СИЛИЦ", "ТИТАН", "ХРОМИ", "БРОМИ", "ФЛУОР", "ОЗОНИ", "ПАРАФ", "БИТУМ"
];

// Keep strictly 5-letter uppercase Cyrillic words
const wordList = Array.from(
  new Set(
    rawWordList
      .map((w) => w.trim().toUpperCase())
      .filter((w) => /^[А-Я]{5}$/.test(w))
  )
);

const alphabet = "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЬЮЯ".split("");

let targetWord = "";
let currentRow = 0;
let currentTile = 0;
let gameOver = false;
let isEvaluating = false;

const board = document.getElementById('board');
const keyboard = document.getElementById('keyboard');
const messageArea = document.getElementById('message-container');

function initGame() {
    targetWord = wordList[Math.floor(Math.random() * wordList.length)];
    currentRow = 0;
    currentTile = 0;
    gameOver = false;
    isEvaluating = false;
    messageArea.textContent = "";
    document.getElementById('game-modal').classList.remove('open');

    board.innerHTML = "";
    for (let i = 0; i < 6; i++) {
        const row = document.createElement('div');
        row.className = 'row';
        for (let j = 0; j < 5; j++) {
            const tile = document.createElement('div');
            tile.className = 'tile';
            tile.id = `tile-${i}-${j}`;
            row.appendChild(tile);
        }
        board.appendChild(row);
    }

    keyboard.innerHTML = "";
    alphabet.forEach((letter) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = letter;
        btn.className = 'key';
        btn.id = `key-${letter}`;
        btn.addEventListener('click', () => handleInput(letter));
        keyboard.appendChild(btn);
    });

    addSpecialKey("←", "Backspace");
    addSpecialKey("ENTER", "Enter");
}

function addSpecialKey(label, action) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.className = 'key wide';
    btn.addEventListener('click', () => handleInput(action.toUpperCase()));
    keyboard.appendChild(btn);
}

function handleInput(key) {
    if (gameOver || isEvaluating) return;

    if (key === 'BACKSPACE') {
        if (currentTile > 0) {
            currentTile--;
            const tile = document.getElementById(`tile-${currentRow}-${currentTile}`);
            tile.textContent = "";
            tile.classList.remove('pop');
        }
    } else if (key === 'ENTER') {
        if (currentTile === 5) checkRow();
        else showMessage("Твърде малко букви!");
    } else if (currentTile < 5 && alphabet.includes(key)) {
        const tile = document.getElementById(`tile-${currentRow}-${currentTile}`);
        tile.textContent = key;
        tile.classList.add('pop');
        currentTile++;
    }
}

async function checkRow() {
    isEvaluating = true;
    let guess = "";
    const tiles = [];

    for (let i = 0; i < 5; i++) {
        const tile = document.getElementById(`tile-${currentRow}-${i}`);
        tiles.push(tile);
        guess += tile.textContent;
    }

    if (!wordList.includes(guess)) {
        showMessage("Няма такава дума в списъка!");
        const row = board.children[currentRow];
        row.classList.remove('shake');
        void row.offsetWidth;
        row.classList.add('shake');
        isEvaluating = false;
        return;
    }

    const targetLetters = targetWord.split("");
    const guessLetters = guess.split("");
    const statuses = Array(5).fill("absent");

    guessLetters.forEach((letter, i) => {
        if (letter === targetLetters[i]) {
            statuses[i] = "correct";
            targetLetters[i] = null;
        }
    });

    guessLetters.forEach((letter, i) => {
        if (statuses[i] !== "correct" && targetLetters.includes(letter)) {
            statuses[i] = "present";
            targetLetters[targetLetters.indexOf(letter)] = null;
        }
    });

    for (let i = 0; i < 5; i++) {
        const tile = tiles[i];
        const letter = guessLetters[i];
        const status = statuses[i];
        const keyBtn = document.getElementById(`key-${letter}`);

        tile.classList.add('flip');
        await new Promise((r) => setTimeout(r, 220));
        tile.classList.add(status);

        if (keyBtn) {
            if (status === "correct") {
                keyBtn.className = 'key correct';
            } else if (status === "present" && !keyBtn.classList.contains('correct')) {
                keyBtn.className = 'key present';
            } else if (
                status === "absent" &&
                !keyBtn.classList.contains('correct') &&
                !keyBtn.classList.contains('present')
            ) {
                keyBtn.className = 'key absent';
            }
        }
        await new Promise((r) => setTimeout(r, 90));
    }

    isEvaluating = false;

    if (guess === targetWord) {
        gameOver = true;
        setTimeout(() => showEndGameModal(true), 400);
    } else if (currentRow === 5) {
        gameOver = true;
        setTimeout(() => showEndGameModal(false), 400);
    } else {
        currentRow++;
        currentTile = 0;
    }
}

function showEndGameModal(won) {
    const modal = document.getElementById('game-modal');
    const title = document.getElementById('modal-title');
    const message = document.getElementById('modal-message');

    modal.classList.add('open');
    if (won) {
        title.textContent = "ПОБЕДА!";
        message.textContent = `Познахте думата: ${targetWord}`;
    } else {
        title.textContent = "КРАЙ НА ИГРАТА!";
        message.textContent = `Свършихте опитите. Думата беше: ${targetWord}`;
    }
}

let msgTimeout;
function showMessage(msg) {
    messageArea.textContent = msg;
    clearTimeout(msgTimeout);
    msgTimeout = setTimeout(() => {
        messageArea.textContent = "";
    }, 2800);
}

document.addEventListener('keydown', (e) => {
    const infoModal = document.getElementById('info-modal');
    if (infoModal.classList.contains('open')) {
        if (e.key === 'Escape') infoModal.classList.remove('open');
        return;
    }

    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.toUpperCase();
    if (key === 'ENTER' || key === 'BACKSPACE' || alphabet.includes(key)) {
        e.preventDefault();
        handleInput(key);
    }
});

document.getElementById('info-btn').addEventListener('click', () => {
    document.getElementById('info-modal').classList.add('open');
});

document.getElementById('close-info-btn').addEventListener('click', () => {
    document.getElementById('info-modal').classList.remove('open');
});

document.getElementById('replay-btn').addEventListener('click', initGame);

initGame();