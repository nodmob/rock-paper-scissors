function getComputerChoice() {
  let randomNumber = Math.random();

  if (randomNumber < 1 / 3) {
    return "rock";
  } else if (randomNumber < 2 / 3) {
    return "paper";
  } else {
    return "scissors";
  }
}

console.log(getComputerChoice());

function getHumanChoice() {
  let userInput = prompt("Choose rock, paper, or scissors:");

  return userInput;
}

console.log(getHumanChoice());
