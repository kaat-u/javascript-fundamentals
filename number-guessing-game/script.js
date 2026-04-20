// Generate random number between 1 and 10
let max = 10;
let min = 1;
let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
let attempts = 3;
console.log("The random number is: " + randomNumber);


function guessNumber() {
    let userInput;
    let result;

    userInput = parseInt(document.getElementById("num").value); 

    if (userInput === randomNumber) {
        result = "<h2>Correct! You guessed the number.</h2>";
        attempts = 0;

    } else {
        attempts = attempts - 1;

        if (attempts === 2) {
            result = "<h4>Wrong guess. You have 2 attempts left.</h4>";
        }
        else if (attempts === 1) {
            result = "<h4>Wrong guess. You have 1 attempt left.</h4>";
        } 
        else {
            result = "<h5>Game over. The number was: " + randomNumber + "</h5>";
            attempts = 0;
        }
    }
    
    document.getElementById("finalResult").innerHTML =
        "<h3>RESULT</h3>"
        + result;
}

function resetGame() {
    document.getElementById("num").innerHTML = "";
    document.getElementById("num").value = "";
    document.getElementById("num").focus();
    document.getElementById("finalResult").innerHTML = "";
    attempts = 3;
    randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    console.log("The random number is: " + randomNumber);
}
