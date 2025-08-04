let randomNumber = Math.floor(Math.random() * 10) + 1;
let chances = 3;
let guessHistory = [];

function checkGuess() {
    const guess = parseInt(document.getElementById("guessInput").value);
    const message = document.getElementById("message");
    const history = document.getElementById("history");

    if (isNaN(guess) || guess < 1 || guess > 10) {
        message.textContent = "Enter number between 1 and 10.";
        message.className = "error";
        return;
    }

    guessHistory.push(guess); 
    history.textContent = "Your guesses: " + guessHistory.join(", ");

    if (guess === randomNumber) {
        message.textContent = "Correct! You guessed it!";
        message.className = "success";
        disableInput();
    } else {
        chances--;
        if (chances === 0) {
            message.textContent = `Wrong! No chances left. The number was ${randomNumber}.`;
            message.className = "error";
            disableInput();
        } else {
            const hint = guess < randomNumber ? "Too low" : "Too high";
            message.textContent = `${hint}. You have ${chances} chance${chances === 1 ? '' : 's'} left.`;
            message.className = "error";
        }
    }
}

function disableInput() {
    document.getElementById("guessInput").disabled = true;
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 10) + 1;
    chances = 3;
    guessHistory = [];
    document.getElementById("guessInput").disabled = false;
    document.getElementById("guessInput").value = '';
    document.getElementById("message").textContent = '';
    document.getElementById("message").className = '';
    document.getElementById("history").textContent = '';
}
