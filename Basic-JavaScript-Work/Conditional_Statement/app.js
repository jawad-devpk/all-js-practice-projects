// Conditional Statement

let age = 15;
if(age >= 18){
  console.log("You are eligible to ovote")
}
else{
  console.log("Your are Not eligible to ovote")
}


let temprature = 15;
if (temprature > 30){
    console.log("It's Hot")
} else if(temprature > 20){
    console.log("It's Warm")
} else{
    console.log("It's Coal")
}


let marks = 75;
if(marks >= 80){
    console.log("Grade A1")
} else if(marks >=75){
    console.log("Grade A")
} else if(marks >=50){
    console.log("Grade B")
} else{
    console.log("You Are Fail")
}



// Switch Statement
let month = 4;
switch(month){
    case 1:
        console.log("1 is Jaunary")
        break;
    case 2:
        console.log("2 is febuary")
        break;
    case 3 :
        console.log("3 is March")
        break;
    case 4:
        console.log("4 is april")
        break;
    default:
        console.log("this month is not availible")
}