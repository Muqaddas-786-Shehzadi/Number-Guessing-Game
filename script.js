

let randomNumber = Math.floor(Math.random() * 100) + 1;

const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");

// Check guess
checkBtn.addEventListener("click", () => {
  const guess = Number(guessInput.value);

  if (!guess) {
    message.textContent = "❗ Please enter a number!";
    message.style.color = "yellow";
    return;
  }

  if (guess < randomNumber) {
    message.textContent = "📉 Too low! Try again.";
    message.style.color = "orange";
  } 
  else if (guess > randomNumber) {
    message.textContent = "📈 Too high! Try again.";
    message.style.color = "orange";
  } 
  else {
    message.textContent = "🎉 Correct! You guessed it!";
    message.style.color = "#00eaff";
  }

   guessInput.value = ""; // Clear input
    guessInput.focus();
});
t

// Restart game
restartBtn.addEventListener("click", () => {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  message.textContent = "";
  guessInput.value = "";
});
