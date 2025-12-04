const body = document.querySelector('body');
const startButton = document.querySelector('#start-button')
const startForm = document.querySelector('#start-form')

const start = document.querySelector('#start')
const reset = document.querySelector('#reset')

start.addEventListener('click', (e) =>{
    e.preventDefault();
    startForm.style.display = "flex";
})

reset.addEventListener('click', (e) => {
    gameBoard.resetBoard();
})

startButton.addEventListener('click', (e) =>{
    e.preventDefault();
    let player1 = document.getElementById("player-one").value;
    let player2 = document.getElementById("player-two").value;
    gameBoard.assignPlayers(player1, player2);
    startForm.style.display = "none";
})

const winningCombos =[
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
];

function User(name, marker){
    let score = 0;
    return{
        name,
        marker,
        score
    };
}

const gameBoard = (() => {
    const display = document.createElement('div');
    display.classList.add('display');

    let board = ['','','','','','','','',''];
    let p1, p2, currentPlayer;

    const assignPlayers = (player1, player2) => {
        p1 = new User(player1, 'X');
        p2 = new User(player2, 'O');
        currentPlayer = p1;
        document.getElementById('p1').textContent = "Player 1: " + player1;
        document.getElementById('p2').textContent = "Player 2: " + player2;
    }

    const checkBoard = (marker) => {
        displayBoard();
        for(const combo of winningCombos){
            const[a,b,c] = combo;
            if(board[a] == marker && board[b] == marker && board[c] == marker){
                alert(currentPlayer.name + " wins!");
                currentPlayer.score += 1;
                resetBoard();
            }
        }
        if(!board.includes('')){
            alert('Tie!');
            resetBoard();
        }
    }

    const resetBoard = () => {
        board = ['','','','','','','','',''];
        displayBoard();
    }
    
    const setBoard = (position) => {
        if(currentPlayer == null){
            alert("Please enter players first");
        }
        else{
            let marker = currentPlayer.marker;
            if(board[position] === ''){
                board[position] = marker;
                displayBoard();
                checkBoard(marker);
                if(currentPlayer == p1){currentPlayer = p2}
                else{currentPlayer = p1};
            }
            else{
                console.log("Invalid");
            }
        }
        
    }

    const displayBoard = () => {
        display.textContent = '';
        board.forEach((value, index) => {
            const displayMarker = document.createElement('button');
            displayMarker.addEventListener('click', () => {
                setBoard(index);
            })
            displayMarker.textContent = value;
            display.appendChild(displayMarker);
        });
        body.appendChild(display);
    }

    displayBoard();
    return {board, assignPlayers, checkBoard, resetBoard, setBoard, displayBoard};
})();
