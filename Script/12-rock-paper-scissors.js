let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
  };


  updateScoreElement();

let isAutoPlaying = false;
let intervalID;


function autoPlay() {
    if (!isAutoPlaying) {
      intervalID = setInterval(() => {
        const playerMove = pickComputerMove();
        playGame(playerMove);
      }, 1000);
      isAutoPlaying = true;

  } else {
    clearInterval(intervalID);
    isAutoPlaying = false
  }
}

document.querySelector('.js-rock-button')
  .addEventListener('click', () => {
    playGame('rock');
  });

document.querySelector('.js-paper-button')
  .addEventListener('click', () => {
    playGame('paper');
  });

document.querySelector('.js-scissors-button')
  .addEventListener('click', () => {
    playGame('scissors');
  });

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'r') {
    playGame('rock');
  } else if (event.key === 'p') {
    playGame('paper');
  } else if (event.key === 's') {
    playGame('scissors');
  }
});

function playGame(playerMove) {
  const computerChoice = pickComputerMove();

  let result = '';

  if (playerMove === 'scissors') {
    if (computerChoice === 'rock') {
      result  = 'You lose';
    } else if (computerChoice === 'paper') {
      result = 'You win';
    } else if (computerChoice === 'scissors') {
      result = 'Tie';
    }
  } else if (playerMove === 'paper') {
    if (computerChoice === 'rock') {
      result  = 'You win';
    } else if (computerChoice === 'paper') {
      result = 'Tie';
    } else if (computerChoice === 'scissors') {
      result = 'You lose';
    }
  } else if (playerMove === 'rock') {
    if (computerChoice === 'rock') {
      result  = 'Tie';
    } else if (computerChoice === 'paper') {
      result = 'You lose';
    } else if (computerChoice === 'scissors') {
      result = 'You win';
    }
  }

  if (result === 'You win') {
    score.wins += 1;
  } else if (result === 'You lose') {
    score.losses += 1
  } else if (result === 'Tie') {
    score.ties += 1
  }

  localStorage.setItem('score', JSON.stringify(score));   
  
  updateScoreElement();

  document.querySelector(".js-result").innerHTML = result;
  
  document.querySelector(".js-moves").innerHTML 
  = `you
    <img src="/emoji/${playerMove}-emoji.png"
    class="move-icon">
    -
    <img src="/emoji/${computerChoice}-emoji.png"
    class="move-icon">
    Computer`;
}

function updateScoreElement () {
  
  document.querySelector('.js-score')
  .innerHTML = `Wins: ${score.wins}, losses: ${score.losses}, Ties: ${score.ties}`; 

}

function pickComputerMove() {
  const randomNumber = Math.random();

  let computerChoice = '';

  if (randomNumber >= 0 &&  randomNumber <1/3) {
    computerChoice = 'rock';
  } else if (randomNumber >= 1/3 && randomNumber < 2/3) {
    computerChoice = 'paper';
  } else if (randomNumber >= 2/3 && randomNumber < 1) {
    computerChoice = 'scissors';
  }

  return computerChoice;
}