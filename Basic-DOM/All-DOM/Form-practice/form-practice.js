
let form1 = document.querySelector("form");
let allinput = document.querySelectorAll("input");
let targetContainer = document.querySelector("#container")

form1.addEventListener('submit', function (value) {
    value.preventDefault()

    let crtBox = document.createElement("div")
    crtBox.classList.add('box')

    let crtPecture = document.createElement("div")
    crtPecture.classList.add('pecture')

    let crtImg = document.createElement("img");
    crtImg.setAttribute("src", allinput[0].value)

    let crtH3 = document.createElement("h3")
    crtH3.textContent = allinput[1].value;

    let crtH4 = document.createElement("h4")
    crtH4.textContent = allinput[2].value;

    let crtH5 = document.createElement("h5")
    crtH5.textContent = allinput[3].value;

    crtPecture.appendChild(crtImg)
    crtBox.appendChild(crtPecture)
    crtBox.appendChild(crtH3)
    crtBox.appendChild(crtH4)
    crtBox.appendChild(crtH5)

    targetContainer.appendChild(crtBox)

    allinput.forEach(function (ele) {
        if (ele.type !== 'submit') {
            ele.value = ""
        }
    });
});


// ...................................................>
// ...................................................>

let abc = document.getElementById('first-div');

abc.addEventListener('mousemove', function () {
    abc.style.backgroundColor = "yellow"
})

abc.addEventListener('mouseout', function () {
    abc.style.backgroundColor = "red"
})

// ...................................................>
// mouseMove
// ...................................................>
// window.addEventListener('mousemove', function (details) {
//     console.log(details.clientX, details.clientY)
// })

// .....................................................>
// .....................................................>

let targetdiv = document.getElementById('mouseMove');
window.addEventListener('mousemove', function (ele) {
    targetdiv.style.left = ele.clientX + "px";
    targetdiv.style.top = ele.clientY + "px";
})