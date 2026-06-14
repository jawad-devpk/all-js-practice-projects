
let targetButton = document.getElementById("btn");
let targetInput = document.querySelectorAll("input");
let targetMain = document.querySelector("#main")

targetButton.addEventListener('click', function (ele) {
    ele.preventDefault();

    let createCard = document.createElement("div")
    createCard.classList.add('card');

    let createProfile = document.createElement("div")
    createProfile.classList.add("profile");

    let createImg = document.createElement("img")
    createImg.setAttribute('src', targetInput[0].value);

    let createH3 = document.createElement("h3")
    createH3.textContent = targetInput[1].value;

    let createH5 = document.createElement('h5')
    createH5.textContent = targetInput[2].value;

    let createP = document.createElement("p")
    createP.textContent = targetInput[3].value;


    createProfile.appendChild(createImg)
    createCard.appendChild(createProfile)
    createCard.appendChild(createH3)
    createCard.appendChild(createH5)
    createCard.appendChild(createP)


    targetMain.appendChild(createCard);

    targetInput.forEach(function (inp) {
        if (inp.type !== "submit") {
            inp.value = "";
        }
    });
});