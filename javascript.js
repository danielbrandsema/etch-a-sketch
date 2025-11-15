const button = document.createElement('button');
control.appendChild(button);
button.textContent = 'Choose grid size';

button.addEventListener('click', () => {
    let gridSize = parseInt(prompt('Choose the size of the grid by giving a number of squares on each row and column.'));
    if (gridSize >= 100 || gridSize < 2 || isNaN(gridSize)) {
        return;
    } container.textContent = '';
    for (i = 0; i < gridSize*gridSize; i++) {
        const squareDiv = document.createElement('div');
        squareDiv.classList.add('squareDiv');
        container.appendChild(squareDiv);
    }
})

const squares = document.querySelectorAll('.squareDiv')

squares.forEach(squareDiv => {
    let timeoutId;

    squareDiv.addEventListener("mouseover", (event) => {
        clearTimeout (timeoutId);
        event.target.style.backgroundColor = "purple";
    });

    squareDiv.addEventListener("mouseout", (event) => {
        timeoutId = setTimeout(() => {
            event.target.style.backgroundColor = "";
        }, 2000);
    });
});