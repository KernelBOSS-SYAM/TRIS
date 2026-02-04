//tic tac toe
const cells = document.querySelectorAll(".cell");
let board = ["", "", "", "", "", "", "", "", ""];
let curplayer = "X";
let gameActive = true;

//Condizioni di vittoria
const winningConditions = [
    [0, 1, 2],
    [3 ,4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

//Aggiungo event listener a tutte le celle per registare il click del mouse
for (let i = 0; i < cells.length; i++) {
    cells[i].addEventListener("click", () => whenClicked(i));
}

//Funzione che gestisce il click su una cella
function whenClicked(index) {
    // Controllo se la cella è già stata cliccata o se il gioco è finito
    if (board[index] !== "" || !gameActive) {
        return;
    }
    //Assegno alla cella il simbolo del giocattore corrente e controllo se ha vinto 
    board[index] = curplayer;
    cells[index].textContent = curplayer;
    checkWin();
    // cambio giocatore aggiornando il simbolo 
    if (curplayer === "X") {
    curplayer = "O";
    } else {
    curplayer = "X";
    }
}

function checkWin() {
    //iero tutte le condizioni di vittorio finche non ne trovo una vera altrimenti la vincita non è registrata e il gioco continua
    for(let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        //se in una delle celle e presente una cella vuota continuo il gioco
        if (board[a] === '' || board[b] === '' || board[c] === '') {
            continue;
        }
        //se in una delle condizioni di vittoria sono presenti 3 simboli uguali allora il giocatore corrente vince
        if(board[a] === board[b] && board[b] == board[c]) {
            alert("Il giocatore " + curplayer + " Vince!");
            gameActive = false;
            return;
        }

    }
}

//Funzione che riazzera il tabellone e reimposta il primo giocatore a X
function reset() {
    board = ["", "", "", "", "", "", "", "", ""];
    curplayer = "X";
    gameActive = true;
    for (let i = 0; i < cells.length; i++) {
        cells[i].textContent = "";
    }
}