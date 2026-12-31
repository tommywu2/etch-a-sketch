// Variables
const container = document.querySelector("#container");

// Main
for (let i = 0; i < 16; i++) {
    const col = document.createElement("div");
    for (let j = 0; j < 16; j++) {
        const gridBox = document.createElement("div");
        gridBox.classList = "grid";
        col.appendChild(gridBox);
    }
    container.appendChild(col);
}

//Events
document.querySelectorAll(".grid").forEach(div => {
    div.addEventListener("mouseenter", event => {
        div.style.backgroundColor = "blue";
    });
});