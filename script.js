let userSelection;
let sysSelection;

document.querySelectorAll('.user-selection button').forEach((button) => {
    button.addEventListener('click', () => {
        userSelection = button.id;
        playGame();
    });
});

function playGame() {
    generateSysSelection();
    displaySelections();
    determineWinner();
}

function generateSysSelection() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    sysSelection = choices[randomIndex];
}

function displaySelections() {
    document.getElementById(
        'selection'
    ).textContent = `User selected ${userSelection}, System selected ${sysSelection}`;
    document.getElementById(
        'sys-info'
    ).textContent = `System selection: ${sysSelection}`;
}

function determineWinner() {
    if (userSelection === sysSelection) {
        document.getElementById('selection').textContent = "It's a tie!";
    } else if (
        (userSelection === 'rock' && sysSelection === 'scissors') ||
        (userSelection === 'paper' && sysSelection === 'rock') ||
        (userSelection === 'scissors' && sysSelection === 'paper')
    ) {
        document.getElementById('selection').textContent = 'You win!';
    } else {
        document.getElementById('selection').textContent = 'System wins!';
    }
}
