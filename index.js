let newbtn = document.querySelector('.newgame');
let resetbtn = document.querySelector('.reset');
let boxes = document.querySelectorAll('.box');  // all 9 squares
let container = document.querySelector('.container');
let winmsg = document.querySelector('.msg');
let msgcontainer = document.querySelector('.msgcontainer');
let turn1 = true;

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

// when a box is clicked
boxes.forEach(function (box) {
    box.addEventListener('click', function () {
        if (turn1) {
            box.innerHTML = 'O';
            turn1 = false;
        } else {
            box.innerHTML = 'X';
            turn1 = true;
        }
        box.disabled = true;   // disable clicked box
        checkWinner();
    });
});

// show winner + loser
const showwinner = (winner) => {
    let loser = (winner === "X") ? "O" : "X";
    winmsg.innerHTML = `Winner is ${winner}. ${winner} beats ${loser}`;
    msgcontainer.classList.remove('hide');
    disableBoxes();
};

// disable all boxes
let disableBoxes = () => {
    for (let b of boxes) {
        b.disabled = true;
    }
};

const checkWinner = () => {
    let filledCount = 0; // count filled boxes

    for (let pattern of winPattern) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== '' && pos2 !== '' && pos3 !== '') {
            if (pos1 === pos2 && pos2 === pos3) {
                showwinner(pos1); // will also show loser
                return;
            }
        }
    }

    // Count filled boxes
    boxes.forEach(box => {
        if (box.innerText !== "") filledCount++;
    });

    // If all boxes are filled and no winner => Draw
    if (filledCount === 9) {
        winmsg.innerHTML = "It's a Draw! Play again";
        msgcontainer.classList.remove('hide');
    }
};

// reset everything
function reset() {
    turn1 = true;
    newgame();
    msgcontainer.classList.add('hide');
    winmsg.innerHTML = "";
}

// start a new game
function newgame() {
    for (let box of boxes) {
        box.disabled = false;
        box.innerHTML = "";
    }
}

newbtn.addEventListener('click', newgame);
resetbtn.addEventListener('click', reset);
