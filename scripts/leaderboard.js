const scores = [
    "Speler 4 - 450 punten",
    "Speler 5 - 440 punten",
    "Speler 6 - 430 punten",
    "Speler 7 - 420 punten",
    "Speler 8 - 410 punten",
    "Speler 9 - 400 punten",
    "Speler 10 - 390 punten",
    "Speler 11 - 380 punten",
];

const leftColumn = document.getElementById("left-column");
const rightColumn = document.getElementById("right-column");

scores.forEach((score, index) => {
    const listItem = document.createElement("li");
    listItem.textContent = score;
    if (index % 2 === 0) {
        leftColumn.appendChild(listItem);
    } else {
        rightColumn.appendChild(listItem);
    }
});
