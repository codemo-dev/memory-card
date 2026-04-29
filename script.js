let start = document.getElementById("start");
let reset = document.getElementById("reset");
let cards = document.querySelectorAll(".card");
let game_board = document.getElementById("game-board");
let timer = document.getElementById("timer");
let timer_counter = document.querySelector(".timer-counter");
let pause = document.getElementById("pause");
let resume = document.getElementById("resume");
let quit = document.getElementById("quit");
let score = document.getElementById("score");
let score_counter = document.querySelector(".score-counter");

let cards_array = [];

let cards_cont = document.querySelectorAll(".card-back");
let card_values = ["1", "1", "2", "2", "3", "3", "4", "4", "5", "5", "6", "6"];

function shuffle_cards() {
  card_values.sort(() => Math.random() - 0.5);
}

cards_cont.forEach((card, index) => {
  card.textContent = card_values[index];
});

let timerInterval;

function start_timer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(function () {
    let currentTime = parseInt(timer_counter.textContent);
    timer_counter.textContent = currentTime + 1;
  }, 1000);
}

function reset_cards_state() {
  cards.forEach((card) => {
    card.classList.remove("flipped");
    card.classList.remove("matched");
    card.style.display = "none";
    score_counter.textContent = "0";
  });
}

start.addEventListener("click", function () {
  start.disabled = true;
  reset_cards_state();
  cards.forEach(function (card) {
    card.style.display = "block";
  });
  start_timer();
  shuffle_cards();
});

reset.addEventListener("click", function () {
  clearInterval(timerInterval);
  timer_counter.textContent = "0";
  reset_cards_state();

  setTimeout(() => {
    cards.forEach(function (card) {
      card.style.display = "block";
    });
    start_timer();
    shuffle_cards();
  }, 1000);
});

pause.addEventListener("click", function () {
  clearInterval(timerInterval);
});

resume.addEventListener("click", function () {
  start_timer();
});

quit.addEventListener("click", function () {
  clearInterval(timerInterval);
  timer_counter.textContent = "0";
  reset_cards_state();
  start.disabled = false;
});

game_board.addEventListener("click", function (e) {
  let clickedCard = e.target.closest(".card");

  if (clickedCard && !clickedCard.classList.contains("flipped")) {
    if (cards_array.length < 2) {
      clickedCard.classList.add("flipped");
      cards_array.push(clickedCard);
    }
    setTimeout(() => {
      if (cards_array.length === 2) {
        if (cards_array[0].textContent === cards_array[1].textContent) {
          cards_array.forEach((card) => {
            card.classList.add("matched");
          });
          score_counter.textContent = parseInt(score_counter.textContent) + 1;
          cards_array = [];
        } else {
          cards_array.forEach((card) => {
            card.classList.remove("flipped");
          });
          cards_array = [];
        }
      }
    }, 1000);
  }
});
