
let a = document.getElementById("task1")
a.innerText = "Welcom To Sheryians's Coding Scholl !"



// select all <li> elements and print their text using a loop.

// let allli = document.querySelectorAll('li')
// allli.forEach(function (ele) {
//     console.log(ele.textContent)
// })


let li = document.querySelectorAll('li')
for (let i = 0; i < li.length; i++) {
    console.log(li[i].textContent)
}



// ..........................
let sel = document.getElementById('secpara')
sel.innerHTML = "<b>Updated</b> By JavaScript"


// get src
// let getsrc = document.querySelector('img');
// console.log(getsrc.getAttribute('src'))

// select a link and update
let selecta = document.querySelector('a');
selecta.setAttribute('href', "https://sheryians.com")

// set title
let tittle = document.getElementById('settitle')
tittle.setAttribute("title", "some info JS")

// remove disabled btn
let btn = document.querySelector('button');
btn.removeAttribute("disabled");


// createElement
// let creath1 = document.createElement('h1')
// creath1.innerText("This is createElement in js")
// document.body.prepend("h1")
// console.dir(creath1)


// remove element
// let rem = document.querySelector("button").removeChild('button')
// rem.removeChild('button')


// ===========================================>
// ===========================================>

let ul = document.querySelector("ul");

let li2 = document.createElement("li")

li2.textContent = "New Task";

ul.appendChild(li2)

