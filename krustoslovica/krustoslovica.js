document.addEventListener('DOMContentLoaded', () => {
    const solutions = [
        "МЕТАН",          // 1 (М)
        "БЕЛТЪЦИ",        // 2 (Е)
        "САПУНИ",         // 3 (Н)
        "ОКСИД",          // 4 (Д)
        "ПОЛИМЕРИЗАЦИЯ",  // 5 (Е)
        "АЛКОХОЛИ",       // 6 (Л)
        "ЕСТЕР",          // 7 (Е)
        "ГЛИЦЕРОЛ",       // 8 (Е)
        "ВОДОРОД"         // 9 (В)
    ];

    const columns = Array.from(document.querySelectorAll('.column')).map((col) =>
        Array.from(col.querySelectorAll('.cell'))
    );

    const checkBtn = document.getElementById('check-button');
    const revealBtn = document.getElementById('reveal-button');
    const infoBtn = document.getElementById('info-btn');
    const closeInfoBtn = document.getElementById('close-info-btn');
    const infoModal = document.getElementById('info-modal');
    const gameModal = document.getElementById('game-modal');
    const replayBtn = document.getElementById('replay-btn');

    let checkPressCount = 0;

    // 1. Input handling WITHOUT auto-advancing or auto-Enter jumping
    columns.forEach((colCells, colIndex) => {
        colCells.forEach((cell, rowIndex) => {
            cell.addEventListener('input', (e) => {
                // Keep only single Cyrillic/alphabetic character
                const cleaned = e.target.value.replace(/[^А-Яа-яЁёA-Za-z]/g, '').slice(-1).toUpperCase();
                e.target.value = cleaned;
                cell.classList.remove('error', 'success');
            });

            cell.addEventListener('keydown', (e) => {
                // Prevent Enter from submitting/jumping automatically
                if (e.key === 'Enter') {
                    e.preventDefault();
                    return;
                }

                // Optional arrow-key navigation for desktop convenience
                if (e.key === 'ArrowDown' && rowIndex < colCells.length - 1) {
                    e.preventDefault();
                    colCells[rowIndex + 1].focus();
                } else if (e.key === 'ArrowUp' && rowIndex > 0) {
                    e.preventDefault();
                    colCells[rowIndex - 1].focus();
                } else if (e.key === 'ArrowRight' && colIndex < columns.length - 1) {
                    e.preventDefault();
                    const nextCol = columns[colIndex + 1];
                    nextCol[Math.min(rowIndex, nextCol.length - 1)].focus();
                } else if (e.key === 'ArrowLeft' && colIndex > 0) {
                    e.preventDefault();
                    const prevCol = columns[colIndex - 1];
                    prevCol[Math.min(rowIndex, prevCol.length - 1)].focus();
                }
            });
        });
    });

    // 2. Check answers & show "Виж отговорите" after the 2nd press
    checkBtn.addEventListener('click', () => {
        checkPressCount += 1;
        let allCorrect = true;

        columns.forEach((colCells, colIndex) => {
            const correctWord = solutions[colIndex];

            colCells.forEach((cell, rowIndex) => {
                const letter = cell.value.trim().toUpperCase();

                if (letter === "" || letter !== correctWord[rowIndex]) {
                    cell.classList.add('error');
                    cell.classList.remove('success');
                    allCorrect = false;
                } else {
                    cell.classList.add('success');
                    cell.classList.remove('error');
                }
            });
        });

        if (checkPressCount >= 2 && revealBtn) {
            revealBtn.hidden = false;
        }

        if (allCorrect) {
            gameModal.classList.add('open');
        }
    });

    // 3. Reveal all answers when "Виж отговорите" is clicked
    revealBtn.addEventListener('click', () => {
        columns.forEach((colCells, colIndex) => {
            const correctWord = solutions[colIndex];
            colCells.forEach((cell, rowIndex) => {
                cell.value = correctWord[rowIndex] || "";
                cell.classList.remove('error');
                cell.classList.add('success');
            });
        });
    });

    // 4. Reset board without full page reload
    function resetCrossword() {
        checkPressCount = 0;
        revealBtn.hidden = true;
        gameModal.classList.remove('open');

        columns.forEach((colCells) => {
            colCells.forEach((cell) => {
                cell.value = "";
                cell.classList.remove('error', 'success');
            });
        });
    }

    replayBtn.addEventListener('click', resetCrossword);

    // 5. Info modal
    infoBtn.addEventListener('click', () => {
        infoModal.classList.add('open');
    });

    closeInfoBtn.addEventListener('click', () => {
        infoModal.classList.remove('open');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            infoModal.classList.remove('open');
            gameModal.classList.remove('open');
        }
    });
});