great()

function great(){
    console.log("hello")
}

// let multiply =  (a,b) =>{
//     return a*b;
// }
// multiply(3,4)

function sayhi(name = "Guist"){
    console.log("hi",name)
}
sayhi()

function abc(a,b,c,...num){
    console.log(a,b,c,num)
}
abc(1,2,3,4,5,6,7,8)

function getscore(...score){
    // console.log(score)
    let total = 0;
    score.forEach(function (value){
        total =  total + value;
    });
    return total;
}
console.log(getscore(10,12,18,14))

// ......................................................
function checkage (age){
    if(age < 18) return "Too Young";
    return "Allowd";
}
console.log(checkage(12));
//.................................................
function f(){
    return;
}
console.log(f())
//..................................................
function abcd(val){
    val();
}
abcd(function () {
    console.log("heloo..........");
});
//..................................................
function ab(){
    let a = 10;
    return function (){
        console.log(a)
    }
}
let output = ab();
output();
//...............................................
console.log("..........")
function outers(){
    let count = 0;
    return function (){
        count++;
        console.log(count)
    }
}
let couNt = outers();
couNt();
couNt();
//...........................................
(function x(){
    console.log("IIFE function")
})();