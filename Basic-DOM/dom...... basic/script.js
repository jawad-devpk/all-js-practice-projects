
let h1 = document.querySelector("h1")
h1.innerHTML = "<i>hey kaise hoi </i>"
console.dir(h1)
// console.log(abc)


// let a = document.querySelector('a')
// a.href = "https://www.google.com"
// a.setAttribute("href", "https://www.google.com")
// console.dir(a)


// setAttribut.......
// let image = document.querySelector("img")
// image.setAttribute("src", "https://images.unsplash.com/photo-1761839258671-6495fdc188b3?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")



// removeAttribute........
// let x = document.querySelector("a")
// console.log(x.getAttribute("href"))
// console.log(x.removeAttribute("href"))



// createElement.............
let h2 = document.createElement('h2')
h2.textContent = "Hello this is h2 in js"
document.body.prepend(h2)

// let createh1 = document.createElement('h1')
// createh1.textContent = "Hello ji kaise hoi."
// document.querySelector("body").append(createh1)

// removeElement
let removeele = document.querySelector('h5')
removeele.remove()


// append and prepend
// let addh1 = document.createElement('h2')
// addh1.textContent = "hey e js wala h2 hai??"
// document.querySelector('div').appendChild(h2)


// styling in using js
let jsstyle = document.querySelector('h3')
// jsstyle.style.color = "black"
// // jsstyle.style.fontFamily = ""
jsstyle.style.textTransform = "capitalize"
// jsstyle.style.backgroundColor =   "yellow"
// jsstyle.style.fontSize = "40px"
// console.dir(jsstyle)


// addClass
// let jsclass = document.querySelector('h4')
// jsclass.classList.add("hello")
// console.dir(jsclass)

// removeClass
let removeclass = document.querySelector("h4")
removeclass.classList.toggle('hello')



// -------------------------->
let ok = document.getElementsByClassName('para')
console.dir(ok)