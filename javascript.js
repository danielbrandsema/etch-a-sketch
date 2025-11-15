function multiplySquares() {
    for (i = 0; i < 16*16; i++) {
        const squareDiv = document.createElement('div');
        squareDiv.classList.add('squareDiv');
        container.appendChild(squareDiv);
    }
}

multiplySquares();

/* 
function playGame() {
    function getRandomInt() {
        return Math.floor(Math.random() * 3) + 1; // cleaner: always 1, 2, or 3
    }

    function getComputerChoice() {
        let randomNumber = getRandomInt();
        if (randomNumber === 1) {
            return 'rock';
        } else if (randomNumber === 2) {
            return 'paper';
        } else return 'scissors';
    }

    function getComputerChoice() {
        const options = ['rock', 'paper', 'scissors'];
        return options[Math.floor(Math.random() * 3)];
    }


    function playRound(computerChoice, humanChoice) {
        let result;
        if ((computerChoice === 'rock') && (humanChoice === 'paper')) {
            result = "You win! Paper beats rock.";
            humanScore++;
        } else if ((computerChoice === 'rock') && (humanChoice === 'scissors')) {
            result = "You lose! Rock beats scissors.";
            computerScore++;
        } else if ((computerChoice === 'paper') && (humanChoice === 'rock')) {
            result = "You lose! Paper beats rock.";
            computerScore++;
        } else if ((computerChoice === 'paper') && (humanChoice === 'scissors')) {
            result = "You win! Scissors beats paper.";
            humanScore++;
        } else if ((computerChoice === 'scissors') && (humanChoice === 'rock')) {
            result = "You win! Rock beats scissors.";
            humanScore++;
        } else if ((computerChoice === 'scissors') && (humanChoice === 'paper')) {
            result = "You lose! Scissors beats paper.";
            computerScore++;
        } else result = "Equal score! Try again.";
        return result;
    }

    function handleClick(humanChoice) {
        const computerChoice = getComputerChoice();
        const result = playRound(computerChoice, humanChoice);

        p1.textContent = `Computer chose: ${computerChoice}`;
        p2.textContent = `You chose: ${humanChoice}`;
        p3.textContent = `${result}`;
        p4.textContent = `Score — You: ${humanScore} | Computer: ${computerScore}`;

        checkWinner();
    }
    
    function checkWinner() {
        if (humanScore === 5 || computerScore === 5) {
            alert(`Game over! ${
                humanScore === 5 ? 'You win!' : 'Computer wins!'
            } Restarting game...`)        
            
            humanScore = 0;
            computerScore = 0;

            p1.textContent = '';
            p2.textContent = '';
            p3.textContent = '';
            p4.textContent = '';
        }
    }

    btnRock.addEventListener('click', () => handleClick('rock'));
    btnPaper.addEventListener('click', () => handleClick('paper'));
    btnScissors.addEventListener('click', () => handleClick('rock'));
} 

playGame() 
*/