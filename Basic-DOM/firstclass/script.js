document.getElementById("heading").style.color = "red";



let btn = document.getElementsByClassName("btn1")[0]
btn.addEventListener("downup", function () {
    alert("Button click howa????")
})



let Button = document.getElementById("demo")
Button.addEventListener("click", () => {
    alert("my name is jawad")
})

document.getElementById("tittle").innerHTML = "Welcom to JavaScript DOM"


// ..............................................

function hi() {
    // document.getElementById("ok").innerHTML = "Change Text"
    // document.getElementById("ok").style.fontSize = "60px"
    // document.getElementById("ok").remove.style.fontSize = "10px"

    let ele = document.getElementById("ok");

    if (ele.style.fontSize === "60px") {
        ele.style.fontSize = "16px"
    } else {
        ele.style.fontSize = "60px"
    }
    ele.innerHTML = "Change Text"
}



// empty p
document.getElementById("para").innerHTML = "This is a para...."