// function
function name(){
    console.log("Name function / Simple function")
}
name();

// function expression
let ok = function(){
    console.log("Function Expression")
}
ok()

// Arrow function
let fun = () =>{
    console.log("Arrow Function")
}
fun();


// argument vs parameter
function name(value1){
    console.log(`${value1} form lahore`)
}
name("jawad"); 
name("ahmad"); 
name("khan"); 

function kpk(num1, num2){
    console.log(num1 +num2)
}
kpk(10,20)
kpk(2,8)
kpk(4,8)

function num(value1, value2){
    console.log(value1 + value2)
}
num(5 ,10)
num(15 ,20)

// Default  rest amd spread parameter
// default
function defaultnum(v1 = 2 , v2 = 8){
    console.log(v1 + v2)
}   
defaultnum(20,2)

// rest
function abc(...v){
    console.log(v)
}
abc(1,2,3,4,5,6,7,8,9,10)

function hello(a,b,...val1){
    console.log(a,b,val1)
}
hello(1,2,3,4,5,6,7)

// return
function ab(x){
    return 10 +5;
}

let val = ab(5);
console.log(val)

// closure and lexical scoping
// function abc(){
//     let a = 90;
//     return function(){
//         console.log(a)
//     }
// }
// abc()

// IIFE (Immediatly Invoked Function Expression)
// (function () {
//     // let a = 9;
//     console.log("hey heloo....")
// }) ();

// Hoisting difference b/w declaration and expression
abce()


let abce =function () {
    console.log("hello.......")
}

