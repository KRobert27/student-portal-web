let playerName;
let playerMoney;
let computerMoney;
const choices = ['rock', 'paper', 'scissors'];
let betAmount = '';

function getPlayerData(event) {
  playerName = document.getElementById('nickName').value;
  playerMoney = document.getElementById('money').value;
  playerMoney = parseInt(playerMoney, 10);

  document.getElementById('playerName').textContent = playerName;
  document.getElementById('playerMoney').textContent = playerMoney;

  computerMoney = Math.floor(Math.random() * 1000) + parseInt(playerMoney, 10);

  document.getElementById('computerMoney').textContent = computerMoney;
  document.getElementsByClassName('betting')[0].style.visibility = 'visible';
  document.getElementsByClassName('playerData')[0].style.visibility = 'hidden';

  event.preventDefault();
}

function determineWinner(playerSelection, computerChoice) {
  if (playerSelection === computerChoice) {
    return 'draw';
  }
  if (
    (playerSelection === 'rock' && computerChoice === 'scissors') ||
    (playerSelection === 'paper' && computerChoice === 'rock') ||
    (playerSelection === 'scissors' && computerChoice === 'paper')
  ) {
    return 'player';
  }
  return 'computer';
}

function setBet() {
  betAmount = document.getElementById('bet').value;

  if (betAmount === '') {
    alert('Please set a bet amount');
    return;
  }

  betAmount = parseInt(betAmount, 10);

  if (betAmount > playerMoney) {
    alert('You do not have enough money to bet');
    return;
  }
  if (betAmount > computerMoney) {
    alert('Computer does not have enough money to bet');
    return;
  }

  playerMoney = parseInt(playerMoney, 10) - parseInt(betAmount, 10);

  document.getElementById('playerMoney').textContent = playerMoney;
  document.getElementsByClassName('betting')[0].style.visibility = 'hidden';
}

function playerChoice(choice) {
  if (betAmount === '') {
    alert('Please set a bet amount');
    return;
  }

  const images = document.getElementsByClassName('playerChoices')[0].children;

  for (let i = 0; i < images.length; i += 1) {
    if (images[i].id !== choice) {
      images[i].style.visibility = 'hidden';
    }
  }

  const computerSelection = choices[Math.floor(Math.random() * choices.length)];

  document.getElementById('computerSelection').src = `${computerSelection}.png`;
  document.getElementById('computerSelection').style.visibility = 'visible';
  document.getElementById('newRound').style.visibility = 'visible';

  const winner = determineWinner(choice, computerSelection);

  switch (winner) {
    case 'player':
      playerMoney = parseInt(playerMoney, 10) + parseInt(betAmount, 10) + parseInt(betAmount, 10);
      computerMoney = parseInt(computerMoney, 10) - parseInt(betAmount, 10);
      document.getElementById('playerMoney').textContent = playerMoney;
      document.getElementById('computerMoney').textContent = computerMoney;
      document.getElementById('whoWins').textContent = `${playerName} !`;
      break;
    case 'computer':
      computerMoney = parseInt(computerMoney, 10) + parseInt(betAmount, 10);
      document.getElementById('playerMoney').textContent = playerMoney;
      document.getElementById('computerMoney').textContent = computerMoney;
      document.getElementById('whoWins').textContent = 'Computer !';
      break;
    case 'draw':
      playerMoney = parseInt(playerMoney, 10) + parseInt(betAmount, 10);
      document.getElementById('playerMoney').textContent = playerMoney;
      document.getElementById('whoWins').textContent = 'Draw!';
      break;
    default:
      break;
  }
}

function newRound() {
  if (playerMoney <= 0) {
    alert('You lost all your money');
    window.location.reload();
  }

  if (computerMoney <= 0) {
    alert('Computer lost all its money');
    window.location.reload();
  }

  document.getElementById('computerSelection').style.visibility = 'hidden';
  document.getElementById('whoWins').textContent = '';
  document.getElementsByClassName('betting')[0].style.visibility = 'visible';
  document.getElementById('bet').value = '';
  document.getElementById('newRound').style.visibility = 'hidden';

  betAmount = '';

  const images = document.getElementsByClassName('playerChoices')[0].children;
  for (let i = 0; i < images.length; i += 1) {
    images[i].style.visibility = 'visible';
  }
}

window.onload = () => {
  document.getElementById('gettingPlayerData').addEventListener('submit', getPlayerData);
  document.getElementById('betButton').addEventListener('click', setBet);
  document.getElementById('newRound').addEventListener('click', newRound);
  document.getElementById('rock').addEventListener('click', () => playerChoice('rock'));
  document.getElementById('paper').addEventListener('click', () => playerChoice('paper'));
  document.getElementById('scissors').addEventListener('click', () => playerChoice('scissors'));
};
