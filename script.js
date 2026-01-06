<button onclick="changeColorCombination()">Change Color Combination</button>
let isBlackWhite = true;
function changeColorCombination() {
    const colorLeft = document.getElementById("colorLeft");
    const colorRight = document.getElementById("colorRight");

    if (isBlackWhite) {
        colorLeft.style.backgroundColor = "palegreen";
        colorRight.style.backgroundColor = "cyan";
    } else {
        colorLeft.style.backgroundColor = "black";
        colorRight.style.backgroundColor = "white";
    }

    isBlackWhite = !isBlackWhite;
}