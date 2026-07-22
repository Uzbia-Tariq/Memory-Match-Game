/// Memory Match Game

const gameBoard = document.getElementById("gameBoard");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const restartButton = document.getElementById("restartBtn");
const message = document.getElementById("message");

let moves = 0;
let timer = 0;
let timerInterval;

let firstCard = null;
let secondCard = null;
let lockBoard = false;

const emojis = [
    "🍎","🍎",
    "🍌","🍌",
    "🍇","🍇",
    "🍉","🍉",
    "🍒","🍒",
    "🥝","🥝",
    "🍍","🍍",
    "🥥","🥥"
];

let cards = [];

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function initializeGame() {

    moves = 0;
    timer = 0;

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    movesDisplay.textContent = moves;
    timerDisplay.textContent = timer;
    message.textContent = "";

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timer++;
        timerDisplay.textContent = timer;
    }, 1000);

    shuffle(emojis);

    cards = [];
    gameBoard.innerHTML = "";

    emojis.forEach((emoji, index) => {

        cards.push({
            emoji: emoji,
            isFlipped: false,
            isMatched: false
        });

        const card = document.createElement("div");

        card.className = "card";
        card.dataset.index = index;
        card.textContent = "?";

        card.addEventListener("click", flipCard);

        gameBoard.appendChild(card);

    });

}

function flipCard() {

    if (lockBoard) return;

    const index = this.dataset.index;

    if (cards[index].isFlipped || cards[index].isMatched) return;

    cards[index].isFlipped = true;

    this.textContent = cards[index].emoji;

    if (firstCard === null) {

        firstCard = this;
        return;

    }

    secondCard = this;

    lockBoard = true;

    checkMatch();

}

function checkMatch() {

    const firstIndex = firstCard.dataset.index;
    const secondIndex = secondCard.dataset.index;

    if (cards[firstIndex].emoji === cards[secondIndex].emoji) {

        cards[firstIndex].isMatched = true;
        cards[secondIndex].isMatched = true;

        moves++;
        movesDisplay.textContent = moves;

        firstCard.style.background = "#4CAF50";
        secondCard.style.background = "#4CAF50";

        resetTurn();
        checkWinner();

    } else {

        setTimeout(() => {

            firstCard.textContent = "?";
            secondCard.textContent = "?";

            cards[firstIndex].isFlipped = false;
            cards[secondIndex].isFlipped = false;

            moves++;
            movesDisplay.textContent = moves;

            resetTurn();

        }, 1000);

    }

}

function resetTurn() {

    firstCard = null;
    secondCard = null;
    lockBoard = false;

}

function checkWinner() {

    let matchedCards = 0;

    cards.forEach(card => {

        if (card.isMatched) {
            matchedCards++;
        }

    });

    if (matchedCards === cards.length) {

        clearInterval(timerInterval);

        message.textContent = "🎉 Congratulations! You Won!";

    }

}

restartButton.addEventListener("click", initializeGame);

initializeGame();