let boxes = document.querySelectorAll(".box");
let statusText = document.getElementById("status");
let resetButton = document.getElementById("reset");

let currentPlayer = "X";
let gameActive = true;

let winningPatterns = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (box.innerHTML !== "" || !gameActive) {
            return;
        }

        box.innerHTML = currentPlayer;

        if (currentPlayer === "X") {
            box.classList.add("x");
        } else {
            box.classList.add("o");
        }

        checkWinner();

        if (gameActive) {

            if (currentPlayer === "X") {
                currentPlayer = "O";
            } else {
                currentPlayer = "X";
            }

            statusText.innerHTML = "Player " + currentPlayer + "'s Turn";
        }

    });

});


function checkWinner() {

    for (let pattern of winningPatterns) {

        let a = boxes[pattern[0]].innerHTML;
        let b = boxes[pattern[1]].innerHTML;
        let c = boxes[pattern[2]].innerHTML;

        if (a === "" || b === "" || c === "") {
            continue;
        }

        if (a === b && b === c) {

            statusText.innerHTML =
                "🎉 Player " + currentPlayer + " Wins!";

            gameActive = false;

            return;
        }
    }


    let allFilled = true;

    boxes.forEach((box) => {

        if (box.innerHTML === "") {
            allFilled = false;
        }

    });


    if (allFilled) {

        statusText.innerHTML = "🤝 Match Draw!";

        gameActive = false;
    }

}


resetButton.addEventListener("click", () => {

    currentPlayer = "X";

    gameActive = true;

    statusText.innerHTML = "Player X's Turn";

    boxes.forEach((box) => {

        box.innerHTML = "";

        box.classList.remove("x");
        box.classList.remove("o");

    });

});