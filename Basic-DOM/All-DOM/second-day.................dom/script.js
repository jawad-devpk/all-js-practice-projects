
// let ul = document.querySelector('ul');

// let li = document.createElement('li');

// li.textContent = "New Task"

// ul.appendChild(li)

//................................... 

let image = document.createElement('img')
image.setAttribute("src", "https://imgs.search.brave.com/5oqqXbEAQ7USLWX238OuavDwJc8R3dY1uQuKRsVIEAg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yYWxm/dmFudmVlbi5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMjEv/MDYvUGxhY2Vob2xk/ZXItXy1HbG9zc2Fy/eS04MDB4NDUwLndl/YnA")

image.classList.add("placeholder")

document.querySelector('div').prepend(image)

//.....................................

let dele = document.querySelector('ul')
let li = document.querySelector('li')

dele.removeChild(li)
// li.remove('li').append()

let all = document.querySelectorAll("ul li:nth-child(2n)")
// console.log(all)
all.forEach(function (ele) {
    ele.classList.add("highlight");
});



// ......................................
let sele = document.getElementById('sech1')
sele.style.backgroundColor = 'red'

// ..................................
let a = document.querySelectorAll('p');
a.forEach(function (elem) {
    elem.style.fontSize = '25px'
})