const state = { player: 0, comp: 0, ties: 0 };

function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  const i = Math.floor(Math.random() * options.length);
  return options[i];
}

function decideWinner(player, comp) {
  if (player === comp) return "tie";
  if (player === "rock") {
    return comp === "scissors" ? "win" : "lose";
  }
  if (player === "paper") {
    return comp === "rock" ? "win" : "lose";
  }
  if (player === "scissors") {
    return comp === "paper" ? "win" : "lose";
  }
  return "lose";
}

function updateScore(result) {
  if (result === "win") state.player++;
  else if (result === "lose") state.comp++;
  else state.ties++;
  document.getElementById("playerScore").textContent = "You: " + state.player;
  document.getElementById("compScore").textContent = "Computer: " + state.comp;
  document.getElementById("ties").textContent = "Ties: " + state.ties;
}

function playRound(playerChoice) {
  const compChoice = getComputerChoice();
  const result = decideWinner(playerChoice, compChoice);
  const resultEl = document.getElementById("result");

  if (result === "win") {
    resultEl.textContent = `You chose ${playerChoice} — Computer chose ${compChoice}. You win! 🎉`;
    resultEl.style.color = "green";
  } else if (result === "lose") {
    resultEl.textContent = `You chose ${playerChoice} — Computer chose ${compChoice}. You lose. 💥`;
    resultEl.style.color = "crimson";
  } else {
    resultEl.textContent = `You chose ${playerChoice} — Computer chose ${compChoice}. It's a tie. 🤝`;
    resultEl.style.color = "#333";
  }

  updateScore(result);
}

document.querySelectorAll("button.choice").forEach((btn) => {
  btn.addEventListener("click", () => playRound(btn.dataset.choice));
});

document.getElementById("reset").addEventListener("click", () => {
  state.player = state.comp = state.ties = 0;
  updateScore("");
  document.getElementById("result").textContent =
    "Score reset. Make a choice to start again.";
  document.getElementById("result").style.color = "";
});
