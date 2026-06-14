
// append

function helloFunction() {

    const li1 = document.createElement('li');
    const li2 = document.createElement('li');
    const li3 = document.createElement('li');

    li1.append("KPk");
    li2.append("peshawar")
    li3.append("lahore...")

    document.getElementById('mylist').append(li1, li2, li3)
}

//  ..................................................
function mergelist() {

    const ele = document.getElementById("mylist2").lastElementChild;
    document.getElementById("mylist1").append(ele)
}

// ......................................................
function mergename() {
    let all = document.getElementById("list3").lastElementChild;
    document.getElementById("list2").appendChild(all)
}


// createElement
const createButton = document.createElement("p");
createButton.innerHTML = "This is a paragraph in js"
document.body.appendChild(createButton)

document.getElementById('div1').appendChild(createButton);

// creatButton
const btn = document.createElement("button");
btn.innerHTML = "button in js"

document.body.appendChild(btn)