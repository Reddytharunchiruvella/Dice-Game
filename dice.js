const newGameButton = document.getElementById("newGameBtn");
const startGameButton = document.getElementById("startGameBtn");
const rollDiceButton = document.getElementById("rollDiceBtn");
const holdButton = document.getElementById("holdBtn");
const editPly = document.getElementById("editPly");
const Rules = document.getElementById("rules");
const rollHold = document.getElementById("rollhold");

const diceDOM1 = document.querySelector(".dice1");
const diceDOM2 = document.querySelector(".dice2");

const currentscore1 = document.getElementById("current-1");
const currentscore2 = document.getElementById("current-2");

const playerScore1 = document.getElementById("player-1");
const playerScore2 = document.getElementById("player-2");

const activePlayer1 = document.getElementById("active-1-panel");
const activePlayer2 = document.getElementById("active-2-panel");

const inputValue = document.getElementById("input");

const box2 = document.querySelector(".box-2");
const box3 = document.querySelector(".box-3");
const box4 = document.querySelector(".box-4");

const active1 = document.getElementById("active-1");
const active2 = document.getElementById("active-2");

const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");

const plywon = document.getElementById("plywon");
const DlyScore = document.querySelector("#score");
const close = document.querySelector(".close");
const ok = document.querySelector(".ok");
const editP = document.querySelector("#editP");
const okay = document.querySelector(".okay");

let curScore = 0;
let plyScore1 = 0;
let plyScore2 = 0;
let activePlayer = 1;
let target = 50;

// giving an action to the new game button.
newGameButton.addEventListener("click", () => {
  curScore = 0;
  plyScore1 = 0;
  plyScore2 = 0;
  currentscore1.textContent = curScore;
  currentscore2.textContent = curScore;
  playerScore1.textContent = plyScore1;
  playerScore2.textContent = plyScore2;
  activePlayer === 1 ? (activePlayer = 2) : (activePlayer = 1);
  activePlayer1.classList.add("active");
  activePlayer2.classList.remove("active");
  rollHold.style.display = "none";
});

// giving an action to the start game button.
startGameButton.addEventListener("click", () => {
  rollHold.style.display = "block";
});

// giving an action to the input button.
inputValue.addEventListener("input", () => {
  target = inputValue.value;
});

// giving an action to the close button.
close.addEventListener("click", () => {
  location.reload();
});

// giving an action to the edit button.
editPly.addEventListener("click", () => {
  box3.style.display = "block";
});

// giving an action to the ok button.
ok.addEventListener("click", () => {
  if (input1.value == "" || input2.value == "") {
    editP.style.display = "block";
  } else {
    active1.textContent = input1.value;
    active2.textContent = input2.value;
    box3.style.display = "none";
  }
});

// giving an action to the rules button.
Rules.addEventListener("click", () => {
  box4.style.display = "block";
});

// giving an action to the okay button.
okay.addEventListener("click", () => {
  box4.style.display = "none";
});

// giving an action to the roll dice butoon.
rollDiceButton.addEventListener("click", () => {
  let dice1 = Math.ceil(Math.random() * 6);
  let dice2 = Math.ceil(Math.random() * 6);

  diceDOM1.style.display = "block";
  diceDOM2.style.display = "block";

  if (dice1 != 1 && dice2 != 1) {
    diceDOM1.src = `./images/dice-${dice1}.png`;
    diceDOM2.src = `./images/dice-${dice2}.png`;
    curScore += dice1 + dice2;
    if (activePlayer === 1) {
      currentscore1.textContent = curScore;
    } else {
      currentscore2.textContent = curScore;
    }
  } else {
    diceDOM1.src = `./images/dice-${dice1}.png`;
    diceDOM2.src = `./images/dice-${dice2}.png`;
    curScore = 0;
    if (activePlayer === 1) {
      currentscore1.textContent = curScore;
    } else {
      currentscore2.textContent = curScore;
    }
    switchPlayer();
  }
});

// giving an action to the hold button.
holdButton.addEventListener("click", () => {
  switchScore();
  won();
  switchPlayer();
});

const switchPlayer = () => {
  activePlayer === 1 ? (activePlayer = 2) : (activePlayer = 1);

  activePlayer1.classList.toggle("active");
  activePlayer2.classList.toggle("active");
  curScore = 0;
};

const switchScore = () => {
  if (activePlayer === 1) {
    plyScore1 += curScore;
    curScore = 0;
    currentscore1.textContent = 0;
    playerScore1.textContent = plyScore1;
  } else {
    plyScore2 += curScore;
    curScore = 0;
    currentscore2.textContent = 0;
    playerScore2.textContent = plyScore2;
  }
};

const won = () => {
  if (plyScore1 >= target) {
    box2.style.display = "block";
    plywon.innerText = `${active1.textContent} won the Game....`;
    DlyScore.append(`${plyScore1}`);
  }
  if (plyScore2 >= target) {
    box2.style.display = "block";
    plywon.innerText = `${active2.textContent} won the Game....`;
    DlyScore.append(`${plyScore2}`);
  }
};
