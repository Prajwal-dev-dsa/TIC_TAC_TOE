let btns = document.querySelectorAll(".box");
let newgame = document.querySelector(".new-game");
let resetgame = document.querySelector(".reset-game");
let h2 = document.querySelector("h2");
let toggle = true;
let cnt = 0;
let flag = false;
console.log(btns);

let boxes = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

function resetorstartfresh() {
  flag = false;
  cnt = 0;
  toggle = true;
  for (let box of boxes) {
    btns[box[0]].textContent = "";
    btns[box[1]].textContent = "";
    btns[box[2]].textContent = "";
  }
  btns.forEach((btn) => {
    btn.disabled = false;
  });
  h2.textContent = ``;
  btns.forEach((hide) => {
    hide.classList.remove("hide");
  });
  newgame.classList.add("hide");
  resetgame.classList.remove("hide");
}

newgame.addEventListener("click", () => {
  resetorstartfresh();
});

resetgame.addEventListener("click", () => {
  resetorstartfresh();
});

function drawgame() {
  btns.forEach((btn) => {
    btn.disabled = true;
  });
  h2.textContent = `Game Ended in Draw`;
  btns.forEach((hide) => {
    hide.classList.add("hide");
  });
  newgame.classList.remove("hide");
  resetgame.classList.add("hide");
}

function declarewinner(val1) {
  btns.forEach((btn) => {
    btn.disabled = true;
  });
  h2.textContent = `Congrats ${val1} wins`;
  btns.forEach((hide) => {
    hide.classList.add("hide");
  });
  newgame.classList.remove("hide");
  resetgame.classList.add("hide");
}

function checkwinner() {
  for (let box of boxes) {
    let val1 = btns[box[0]].textContent,
      val2 = btns[box[1]].textContent,
      val3 = btns[box[2]].textContent;
    if (val1 !== "" && val2 !== "" && val3 !== "") {
      if (val1 === val2 && val2 === val3) {
        console.log("valid");
        declarewinner(val1);
        flag = true;
      }
    }
  }
}

btns.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    cnt++;
    if (toggle) {
      btn.textContent = "X";
      btn.style.color = "red";
      toggle = false;
    } else {
      btn.textContent = "O";
      btn.style.color = "blue";
      toggle = true;
    }
    btn.disabled = true;
    checkwinner();
    if (cnt === 9 && !flag) {
      drawgame();
    }
  });
});