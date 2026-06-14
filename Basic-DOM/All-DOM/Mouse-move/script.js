
let sele = document.querySelector("#mouseMove")
sele.addEventListener("mouseover", function () {
    sele.style.backgroundColor = "yellow";
})

sele.addEventListener("mouseout", () => {
    sele.style.backgroundColor = "blue"
})

// -----------
window.addEventListener("mousemove", (ele) => {
    console.log(ele)
})