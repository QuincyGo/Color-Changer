
document.addEventListener("DOMContentLoaded", function() {
    const changeColorBtn = document.getElementById("change-color-btn");
    const colorBox = document.getElementById("color-box");
    const colors = ["red", "blue", "green", "yellow", "purple", "orange"];

    changeColorBtn.addEventListener("click", function() {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        colorBox.style.backgroundColor = randomColor;
    });
});
