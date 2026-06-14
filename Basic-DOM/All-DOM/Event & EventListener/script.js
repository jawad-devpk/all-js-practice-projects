// Click
let h1 = document.querySelector('h1')
h1.addEventListener('click', function () {
    h1.style.color = "red"
    h1.textContent = 'Color Was Change'
})


let p = document.querySelector('p')
p.addEventListener('click', function () {
    p.style.color = 'green'
})

// .................
let p1 = document.getElementById('secpara');

function dblclick() {
    p1.style.color = "orange"
}
p1.addEventListener('dblclick', dblclick)

// p1.removeEventListener('dblclick', dblclick)


// input
let inp = document.querySelector('input');

inp.addEventListener('input', function (ele) {
    if (ele.data !== null) {
        console.log(ele.data)
    }
})

// change
let sel = document.querySelector("select");
let device = document.querySelector("#deviceSelected")
sel.addEventListener("change", function (data) {
    device.textContent = `${data.target.value} Device Selected`
    device.style.color = 'green'
});


// =========================================>
let firstH1 = document.getElementById("fh1");
window.addEventListener('keydown', function (dets) {
    if (dets.key == " ") {
        firstH1.textContent = "SPC"
    }
    else {
        firstH1.textContent = dets.key;
    }
});

// ===============================================>
// input file
// let button = document.querySelector("#btn");
// let input = document.querySelector('#inputFile')

// button.addEventListener('click', function () {
//     input.click();
// })

// input.addEventListener('change', function (dets) {
//     button.textContent = dets.target.files[0].name;
// })




// form...................>
let form = document.querySelector("form");
let inputs = document.querySelectorAll('input')
let thirdMain = document.getElementById("third-main")

form.addEventListener('submit', function (dets) {
    dets.preventDefault();

    let card = document.createElement("div");
    card.classList.add("card")

    let profile = document.createElement("div");
    profile.classList.add("profile")

    let img = document.createElement('img');
    img.setAttribute("src", "https://images.unsplash.com/photo-1767622398131-c9c782b25d3a?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")

    let h3 = document.createElement("h3");
    h3.textContent = "Jawad Ahamd"

    let h5 = document.createElement("h5");
    h5.textContent = "Create by jawad ahmad"

    let p = document.createElement("p")
    p.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit."

    profile.appendChild(img);
    card.appendChild(profile)

    card.appendChild(h3)
    card.appendChild(h5)
    card.appendChild(p)


    thirdMain.appendChild(card)

})