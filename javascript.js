const button = document.createElement('button');
control.appendChild(button);
button.textContent = 'Choose grid size';

button.addEventListener('click', () => {
    let gridSize = parseInt(prompt('Choose the size of the grid by giving a number of squares on each row and column.'));
    if (gridSize >= 100 || gridSize < 2 || isNaN(gridSize)) {
        alert('Choose a number between 2 and 100');
        container.textContent = '';
        return;
    } 
    container.replaceChildren(); 
    const squareSize = 100 / gridSize;

    for (i = 0; i < gridSize*gridSize; i++) {
        const squareDiv = document.createElement('div');
        squareDiv.classList.add('squareDiv');
        squareDiv.style.flexBasis = `${squareSize}%`;
        container.appendChild(squareDiv);
        }
    const squares = document.querySelectorAll('.squareDiv')

    squares.forEach(squareDiv => {
        let timeoutId;

        squareDiv.addEventListener("mouseover", (event) => {
            clearTimeout (timeoutId);
            function colorGen() {
                let color1 = Math.floor(Math.random() * 255) + 1;
                let color2 = Math.floor(Math.random() * 255) + 1;
                let color3 = Math.floor(Math.random() * 255) + 1;
                event.target.style.backgroundColor = 'rgb('+ color1 +','+ color2 +','+ color3 +')';
            };
            colorGen();
        });

        squareDiv.addEventListener("mouseout", (event) => {
            timeoutId = setTimeout(() => {
                event.target.style.backgroundColor = "";
            }, 3000);
        });
    });
})