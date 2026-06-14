//Operator

// let age = 18;
// console.log(age >= 18)



//conditional statement
//if-else
//nested-if-else
//switch
console.log("Before my if statement")
let ages = 21;
if(ages >= 18){
    console.log("You can vote");
}

console.log("After my if statement")

if(ages > 20){
    console.log("you are in 20")
}

let name = "jawad"
if(name == "jawad"){
    console.log(`Welcom ${name}`);
}


// Question
// create a trafic light system that shows wi=hat to do based on color.

 let color = "green";

 if(color == "red"){
    console.log("Stop light is red")
 } 
 if(color == "yello"){
    console.log("Ready light is yello")
 }
if(color == "green"){
    console.log("Go light is green")
}


let age = 12;
if(age >= 18){
    console.log("Your are vote")
} else if(age >= 20){
    console.log("You cann't vote")
} else if(age < 15){
    console.log("You cann't vote2")
}


let marks = 85;
if(marks >= 80){
    console.log("Grade A1")
} else if(marks >= 60){
    console.log("Grade A")
} else if(marks >= 33){
    console.log("Grade B")
} else if(marks < 33){
    console.log("You are fail")
}


let month = "april"
if(month === "jaunary"){
    console.log("winter is here")
} else if(month === "april"){
    console.log("summer is here")
}

let agges = 16;
if(agges >= 18){
    console.log("You are draving")
} else{
    console.log("You are cann't draving")
}


let trafc_light = "blue";
if(trafc_light === "red"){
    console.log("stop light is red")
} else if(trafc_light === "yello"){
    console.log("ready light is yello")
} else if(trafc_light === "green"){
    console.log("Go light is green")
} else{
    console.log("Light is broken")
}



let size = "L";
if(size === "XL"){
    console.log("price is 250 Rs.")
} else if(size === "L"){
    console.log("Price is 200 Rs.")
} else if(size === "M"){
    console.log("price is 100 Rs.")
} else if(size === "S"){
    console.log("price is 50 Rs.")
} else{
    console.log("size not availible")
}



// Nested if-else
    let marrk = 40;
if(marrk >= 33){
    console.log("You are pass")
 if(marrk >= 80){
    console.log("grade O")
 } else{
    console.log("grade A")
 }
} else{
    console.log("Better luck next time")
}
