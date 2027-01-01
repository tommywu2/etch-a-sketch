// Variables
const container = document.querySelector("#container");

const generateBtn = document.querySelector("#generate");

// Main
generateGrid(16, 16);

//Functions
function generateGrid(x, y) {
    for (let i = 0; i < x; i++) {
        const col = document.createElement("div");
        col.classList = "col";
        for (let j = 0; j < y; j++) {
            const gridBox = document.createElement("div");
            gridBox.classList = "grid";
            col.appendChild(gridBox);
        }
        container.appendChild(col);
    }

    document.querySelectorAll(".grid").forEach(div => {
        div.style.opacity = 1;
        div.addEventListener("mouseenter", event => {
            div.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
            if (div.style.opacity > 0) {div.style.opacity -= 0.1;};
        });
    });
}

function deleteGrid() {
    container.replaceChildren();
}

//Events
generateBtn.addEventListener("click", event => {
    let length = prompt("Length of new grid: ");
    length = (length > 100) ? 100 : length;
    deleteGrid();
    generateGrid(length, length);
});