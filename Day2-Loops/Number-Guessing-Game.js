const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Generate random number
let secretNumber = Math.floor(Math.random() * 100) + 1;

// Initialize variables
let guess = 0;
let attempts = 0;

console.log("================================");
console.log("     NUMBER GUESSING GAME");
console.log("================================");
console.log("Guess a number between 1 and 100!");

function askGuess() {

    rl.question("Enter your guess: ", function(answer) {

        guess = Number(answer);

        // Input validation
        if (isNaN(guess) || guess < 1 || guess > 100) {
            console.log("Invalid input! Enter a number between 1 and 100.");
            askGuess();
            return;
        }

        // Count attempts
        attempts++;

        // Compare guess
        if (guess === secretNumber) {

            console.log("Congratulations! You won!");
            console.log("Secret number: " + secretNumber);
            console.log("Total attempts: " + attempts);

            rl.close();

        } 
        else if (guess < secretNumber) {

            console.log("Too low! Try a higher number.");
            askGuess();

        } 
        else {

            console.log("Too high! Try a lower number.");
            askGuess();

        }

    });
}

askGuess();