
let score = 0;
let currentPuzzle = 0;
let time = 60;
let gameOver = false;
let answered = false;
let countdown;

const puzzles = [
    { sequence: "2, 4, 6, 8, ?", answer: 10 },
    { sequence: "5, 10, 15, 20, ?", answer: 25 },
    { sequence: "1, 4, 9, 16, ?", answer: 25 },
    { sequence: "3, 6, 12, 24, ?", answer: 48 },
    { sequence: "10, 20, 30, 40, ?", answer: 50 }
];

function showPuzzle() {
    document.getElementById("sequence").innerText =
        puzzles[currentPuzzle].sequence;

    document.getElementById("progress").innerText =
        `Puzzle ${currentPuzzle + 1} of ${puzzles.length}`;

    document.getElementById("answer").value = "";
    document.getElementById("answer").disabled = false;

    document.getElementById("message").innerText = "";
    document.getElementById("submitBtn").disabled = false;

    answered = false;
}

function checkAnswer() {
    if (gameOver || answered) return;

    const input = document.getElementById("answer").value;

    if (input === "") {
        document.getElementById("message").innerText =
            "Please enter an answer!";
        return;
    }

    if (Number(input) === puzzles[currentPuzzle].answer) {
        score += 10;
        answered = true;

        document.getElementById("score").innerText = score;
        document.getElementById("message").innerText =
            "🎉 Correct! +10 Points";

        document.getElementById("answer").disabled = true;
        document.getElementById("submitBtn").disabled = true;

    } else {
        document.getElementById("message").innerText =
            "❌ Incorrect! Try again.";
    }
}

function newPuzzle() {
    if (gameOver) return;

    if (!answered) {
        document.getElementById("message").innerText =
            "Solve this puzzle first!";
        return;
    }

    if (currentPuzzle === puzzles.length - 1) {
        finishGame();
        return;
    }

    currentPuzzle++;
    showPuzzle();
}

function finishGame() {
    gameOver = true;
    clearInterval(countdown);

    document.getElementById("game").style.display = "none";
    document.getElementById("result").style.display = "block";

    document.getElementById("finalScore").innerText =
        score + " / 50";
}

function startTimer() {
    countdown = setInterval(() => {
        time--;

        document.getElementById("timer").innerText = time;

        if (time <= 0) {
            gameOver = true;
            clearInterval(countdown);
            finishGame();
        }
    }, 1000);
}

function restartGame() {
    score = 0;
    currentPuzzle = 0;
    time = 60;
    gameOver = false;
    answered = false;

    document.getElementById("score").innerText = score;
    document.getElementById("timer").innerText = time;

    document.getElementById("game").style.display = "block";
    document.getElementById("result").style.display = "none";

    showPuzzle();
    startTimer();
}

showPuzzle();
startTimer();
