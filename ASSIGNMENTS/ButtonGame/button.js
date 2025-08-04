let hiddenNumbers = [];
let targetNumber;
let attemptsLeft = 5;
let gameOver = false;

function shuffleHiddenNumbers() {
    const numbers = [1,2,3,4,5,6,7,8,9,10];
    for (let i = numbers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }
    return numbers;
}

function makeGuess(index) {
    if (gameOver) return;

    const button = document.querySelectorAll(".circle")[index];
    const guessedNumber = hiddenNumbers[index];

    if (button.classList.contains("correct") || button.classList.contains("wrong")) return;

    if (guessedNumber === targetNumber) {
        button.classList.add("correct");
        button.textContent = guessedNumber;
        document.getElementById("message").textContent = "Correct! You guessed it!";
        gameOver = true;
    } else {
        button.classList.add("wrong");
        button.textContent = guessedNumber;
        attemptsLeft--;
        if (attemptsLeft === 0) {
            document.getElementById("message").textContent = `Game Over! The number was ${targetNumber}`;
            gameOver = true;
        } else {
            document.getElementById("message").textContent = `Wrong guess. Attempts left: ${attemptsLeft}`;
        }
    }
}

function resetGame() {
    hiddenNumbers = shuffleHiddenNumbers();
    targetNumber = hiddenNumbers[Math.floor(Math.random() * 10)];
    attemptsLeft = 5;
    gameOver = false;

    document.getElementById("targetNumber").textContent = `Find the hidden number: ${targetNumber}`;
    document.getElementById("message").textContent = "";

    const buttons = document.querySelectorAll(".circle");
    buttons.forEach(button => {
        button.classList.remove("correct", "wrong");
        button.textContent = "";
    });
}

resetGame();
