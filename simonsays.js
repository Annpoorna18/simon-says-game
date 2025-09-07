// Game variables
const buttons = document.querySelectorAll('.btn');
const levelDisplay = document.getElementById('level-display');
let gameSequence = [];
let playerSequence = [];
let level = 1;
let isGameActive = false;

// Button colors array
const buttonColors = ['red', 'yellow', 'blue', 'green'];

// Function to start the game
function startGame() {
    isGameActive = true;
    level = 1;
    gameSequence = [];
    playerSequence = [];
    levelDisplay.textContent = `Level: ${level}`;
    generateSequence();
}

// Function to generate a random sequence
function generateSequence() {
    if (level > 15) {
        // If the level exceeds 50, end the game and notify the user
        alert("Congratulations! You've reached the highest level!");
        gameOver();
        return;
    }

    const randomColor = buttonColors[Math.floor(Math.random() * buttonColors.length)];
    gameSequence.push(randomColor);
    playerSequence = []; // Reset player input
    showSequence();
}

// Function to show the sequence by flashing the buttons
function showSequence() {
    let i = 0;
    const interval = setInterval(() => {
        flashButton(gameSequence[i]);
        i++;
        if (i >= gameSequence.length) {
            clearInterval(interval);
            allowPlayerInput(); // Enable player to start input
        }
    }, 700); // Flash every second
}

// Function to flash a button with a white "spark"
function flashButton(color) {
    const button = document.querySelector(`.${color}`);
    
    // Save the original background color
    const originalColor = button.style.backgroundColor;
    
    // Set the background color to white to simulate the spark effect
    button.style.backgroundColor = 'white';
    
    // Reset the background color back to the original color after 0.2 seconds
    setTimeout(() => {
        button.style.backgroundColor = originalColor;
    }, 400); // 0.2 seconds for the initial spark effect
}

// Enable player input (clicking buttons)
function allowPlayerInput() {
    buttons.forEach(button => {
        button.addEventListener('click', handlePlayerClick);
    });
}

// Handle the player's button click
function handlePlayerClick(event) {
    if (!isGameActive) return;

    const clickedColor = event.target.classList[1];
    playerSequence.push(clickedColor);

    flashButton(clickedColor);

    // Check if the player's input matches the game sequence
    if (playerSequence.length === gameSequence.length) {
        if (JSON.stringify(playerSequence) === JSON.stringify(gameSequence)) {
            // Success: increase the level
            level++;
            levelDisplay.textContent = `Level: ${level}`;
            setTimeout(generateSequence, 500); // Wait for 0.5 sec before generating the next sequence
        } else {
            // Game over
            gameOver();
        }
    }
}

// End the game
function gameOver() {
    isGameActive = false;
    alert(`Game Over! You reached Level ${level}`);
    resetGame();
}

// Reset the game to the initial state
function resetGame() {
    level = 1;
    levelDisplay.textContent = `Level: ${level}`;
    gameSequence = [];
    playerSequence = [];
}

// Event listener to start the game when any button is clicked
buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (!isGameActive) {
            startGame();
        }
    });
});
