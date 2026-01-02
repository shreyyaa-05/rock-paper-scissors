let gamepver=false;



let humanScore = 0;
let computerScore =0;
function getcomputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}
function playRound(humanChoice) {
    if (gamepver) return;
    const computerChoice = getcomputerChoice();
    let result = "";
    if (humanChoice === computerChoice) {
        result = "It's a tie!";
    }
    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;   
        result = `You win! ${humanChoice} beats ${computerChoice}.`;
    } else {
        computerScore++;
        result = `You lose! ${computerChoice} beats ${humanChoice}.`;
    }
    updateui(result)    ;
    checkwinner();
}

const resultDiv = document.getElementById("result");
const scorediv = document.getElementById("score");

function updateui(result) {
    resultDiv.textContent = result;
    scorediv.textContent = `Human: ${humanScore} - Computer: ${computerScore}`;
}

function checkwinner() {
    if (humanScore === 5) {
        resultDiv.textContent = "Congratulations! You won the game!";
        gamepver = true;
    }
    else if (computerScore === 5) {
        resultDiv.textContent = "Sorry! The computer won the game!";
        gamepver = true;
    }   
}

function diablebuttons() {
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
}


const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");

rockBtn.addEventListener("click", () => playRound("rock"));
paperBtn.addEventListener("click", () => playRound("paper"));
scissorsBtn.addEventListener("click", () => playRound("scissors"));

