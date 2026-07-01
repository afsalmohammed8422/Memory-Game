// Select Elements
const cards = document.querySelectorAll(".card");
const movesText = document.getElementById("moves");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const restartBtn = document.getElementById("restart");

// Variables
let firstCard = null;
let secondCard = null;
let lockBoard = false;

let moves = 0;
let score = 0;
let matchedPairs = 0;

// Timer
let seconds = 0;
let timerStarted = false;
let timer;

// Shuffle Cards
function shuffleCards() {

    const board = document.querySelector(".game-board");

    const array = [...cards];

    array.sort(() => Math.random() - 0.5);

    array.forEach(card => board.appendChild(card));

}

shuffleCards();

// Timer Function
function startTimer(){

    timer = setInterval(() => {

        seconds++;

        let min = Math.floor(seconds / 60);
        let sec = seconds % 60;

        timeText.innerHTML =
        `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

    },1000);

}

// Card Click
cards.forEach(card=>{

    card.addEventListener("click",flipCard);

});

function flipCard(){

    if(lockBoard) return;

    if(this===firstCard) return;

    if(!timerStarted){

        timerStarted=true;

        startTimer();

    }

    this.classList.add("flip");

    this.innerHTML=this.dataset.icon;

    if(firstCard==null){

        firstCard=this;

        return;

    }

    secondCard=this;

    moves++;

    movesText.innerHTML=moves;

    checkMatch();

}

// Match Checking

function checkMatch(){

    if(firstCard.dataset.icon===secondCard.dataset.icon){

        firstCard.classList.add("matched");

        secondCard.classList.add("matched");

        score+=10;

        matchedPairs++;

        scoreText.innerHTML=score;

        resetTurn();

        if(matchedPairs===8){

            clearInterval(timer);

            setTimeout(()=>{

                alert(
`🎉 Congratulations!

You Won!

🏆 Score : ${score}

🎯 Moves : ${moves}

⏱ Time : ${timeText.innerHTML}`
                );

            },500);

        }

    }

    else{

        lockBoard=true;

        setTimeout(()=>{

            firstCard.classList.remove("flip");
            secondCard.classList.remove("flip");

            firstCard.innerHTML="?";
            secondCard.innerHTML="?";

            resetTurn();

        },900);

    }

}

function resetTurn(){

    firstCard=null;
    secondCard=null;
    lockBoard=false;

}

// Restart

restartBtn.addEventListener("click",()=>{

    location.reload();

});