// Conditional operator
//Logical && (AND)
let mark = 90;
if(mark >= 33 && mark >= 80){
    console.log("You are pass")
    console.log("Grade A1")
}

// Logical OR (||)
let maark = 40;
if(maark >= 33 || maark >= 80){
    console.log("You are pass")
    console.log("Grade A1")
}

// logical !NOT


//Question NO.1
// A "good string" is a string that start with the letter 'a'
// & has a length > 3. write a program to find if a string is
// good or not.

let str = "apple";
if( (str[0] === 'a') && (str.length > 3) ){
    console.log("A good string")
} else{
    console.log("Not good string")
}

//Question No.2
//predict the out put of following code.

let num = 12;
if( (num%3 === 0) && ( (num+1 == 15) || (num-1 == 11) )){
    console.log("Safe")
} else{
    console.log("Unsafe")
}

//Truthy and falsy
if(0){
    console.log("This value is truthy")
} else{
    console.log("This value is falsy")
}

//Switch statement

let color = "yello";
switch(color){
    case "red":
        console.log("this color is red");
        break;
    case "yello":
        console.log("this color is yello");
        break;
    case "green":
        console.log("this color is green");
        break;
    default:
        console.log("Light is broken")
}


let day = 3;
switch(day){
    case 1:
        console.log("It's Monday");
        break;
    case 2:
        console.log("It's Tuesday")
        break;
    case 3:
        console.log("It's Wednesday")
        break;
    case 4:
        console.log("It's Thursday")
        break;
    case 5:
        console.log("It's Friday")
        break;
    case 6:
        console.log("It's Saturday")
        break;
    case 7:
        console.log("It's Sunday")
        break;
    default:
        console.log("No match the weak of day")
}


// alert and prompt

//alert("In this page you see conditional statement Like: (if-else statement and switch statement)")

console.log("this is a simple log")
console.error("this is simple error")
console.warning("this is simple warning")
