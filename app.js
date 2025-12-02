// Initial scores
let userScore = 0;
let compScore = 0;

// Select all HTML elements needed
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const displayUserScore = document.querySelector("#user-score");
const displayCompScore = document.querySelector("#comp-score");

// Generate random computer choice
let genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIndex = Math.floor(Math.random() * 3);
    return options[randIndex];
};

// Visual highlight for the computer's choice
function highlightComputerChoice(choice) {
    let compDiv = document.querySelector(`#${choice}`);
    
    compDiv.classList.add("comp-active");
    
    // Remove highlight after animation
    setTimeout(() => {
        compDiv.classList.remove("comp-active");
    }, 600);
}

// If both user & computer choose same => draw
let drawGame = (userChoice) => {
    msg.innerText = `Game Draw! Both chose ${userChoice}`;
    msg.style.backgroundColor = "yellow";
    msg.style.color = "black";
};

// Check winner & update UI
let showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        msg.style.color = "white";

        userScore++;
        displayUserScore.innerText = userScore;
    } 
    else {
        msg.innerText = `You Lost! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
        msg.style.color = "white";

        compScore++;
        displayCompScore.innerText = compScore;
    }
};

// Main game logic
let playGame = (userChoice) => {

    // Add shake animation effect
    document.body.classList.add("shake");

    setTimeout(() => {
        document.body.classList.remove("shake");

        const compChoice = genCompChoice(); // get computer choice

        highlightComputerChoice(compChoice); // highlight computer selection

        // Draw case
        if (userChoice === compChoice) {
            drawGame(userChoice);
        } else {

            // Determine winner
            let userWin = true;

            if (userChoice === "rock") {
                userWin = compChoice === "paper" ? false : true;
            } 
            else if (userChoice === "paper") {
                userWin = compChoice === "scissors" ? false : true;
            } 
            else {
                userWin = compChoice === "rock" ? false : true;
            }

            showWinner(userWin, userChoice, compChoice);
        }
    }, 300);
};

// Detect user click on choices
choices.forEach((choice) => {
    choice.addEventListener("click", () => {

        const id = choice.getAttribute("id"); // rock/paper/scissors

        // Click animation
        choice.classList.add("active");
        setTimeout(() => {
            choice.classList.remove("active");
        }, 200);

        playGame(id);
    });
});

// Reset game button functionality
document.querySelector("#reset-btn").addEventListener("click", () => {
    userScore = 0;
    compScore = 0;

    displayUserScore.innerText = 0;
    displayCompScore.innerText = 0;

    msg.innerText = "Play Your Move";
    msg.style.backgroundColor = "#222";
    msg.style.color = "white";
});
