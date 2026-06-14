
//Q No.1)JavaScript mai variable declare karne ke 3 tarike kaunse hain?
//Ans.JavaScript mai variable declare karne ye 3 tarike hai.
let a = 30;
const b= 40;
var c = 50;

//Q No.2)var, let aur const mai key difference kya hai?
// var , let aur const mai key differnece ye hai keh.
// var ko ham redeclare b karste hai awar reinitialize b karskte hia same name se.
// let ko ham redeclare nahe karskte likin reinitialize karskte hai.
//const ko ham redeclare nahe karskte awar na reinitialize karskte hia.
// awar const ko ham na declare karske agar ham declare karte hia to sat he value b initizlize karenge.

//Q No.3)JavaScript mai total primitive datatypes kaunse hain?
// JavaScript mai total primitive datatypes 7 hai.
// 1)string 2)Number 3)Boolean 4)undefined 5)null 6)bigint 7)Symbol

//Q No.4)typeof null ka result kya hota hai?
//Ans) typeof null ka result Object aye ga.

//Q No.5)Arithmetic operators aur Comparison operators mai difference kya hai?
//Ans)Arithmetic operators mai addition(+) ,subtraction(-) , multiplication (*)
// awar division(/) 
// Comparison operators mai asign(=) eqality (==) stricequality (===) Not equal(!=)
//awar greaterthan(>) lessthan(<) greaterthan equal(>=) lessthan equal (<=)

//Q No.6)== aur === mai kya farq hai?
//Ans == equal Comparison kaile use  keh value dono baraber hai keh nahe.
// awar === eqaul datatypes b check karta hai keh value awar datatypes dono same hai keh nahe.

//Q No.7)Conditional statement mai if...else if...else ka ek example likho.
let age = 18;
if(age > 18){
  console.log("Yor are adult")
} else if(age === 18){
  console.log("You are turned adult")
} else{
  console.log("You are minor")
}
 

//Q No.8)Ternary operator (? :) ka use karke ek example banao.
let mark = 45;
let pass = (mark > 40) ? "You are pass" : "You are fail"
console.log(pass)


//Q No.9)Array ko declare karne ke do tarike likho.
let arr1 = [1,2,3,4,5]
arr2 = []

//Q No.10)push() aur pop() array methods kya karte hain?
// push last mai element ko add karte hai awar pop last se remove karta hai

//Q No.11)shift() aur unshift() ka difference likho.
//Ans) shift start se element ko remove karta hia awar unshift start mai add karta hai.

//Q No.12)Array mai includes() method kis liye use hota hai?
//Ans) array mai includes() isle use keh check kare kaeh ham ne jo array leya hai isme ye world includes hai keh nahe


//Q No.14)String mai toUpperCase() aur toLowerCase() methods ka kaam kya hai?
// ham ne ek string leya awar is ko console.log(variable k name.toUpperCase)karenge to sare world capital hogata hai
//awar jab string capital lekte hai to isk console.log(variable k name.toLowerCase) karenge to sare small hoga.

//Q No.15)"Hello World".indexOf("World") ka output kya hoga?
//7 hoga

//Q No.16)Pass by Value aur Pass by Reference mai difference example ke sath likho.
//pass by value
let d =10;
let e = d;
e = 20;
console.log("oringal value :" + d)
console.log("updated value :" + e)

//pass by Reference
let arr11 = [1,2,3,4]
let arr12 = arr11;

 arr12.push(5,6)
console.log(arr11)
console.log(arr12)


//Q No.18)const arr = [1,2,3]; arr.push(4); kya ye valid hai? Kyun?
const arr = [1,2,3];
arr.push(4)
console.log(arr) 
// ha ye valid ahi Kyun keh array ko ham keyword k baghir b declare karske hai.

//Q No.19)Template literals (backticks ``) ka use karke ek example likho.
let name = "Jawad";
let lname = "Ahamd";
let fullname = `my name is :${name} last name :${lname}`
console.log(fullname)

//Q No.20Null aur Undefined mai difference kya hai?
// Undefined ye hota keh jab ham ek variable declare karte awar ise koi value nahe dete to ye Undefined hota..
//null ye hota keh jab ham variable declare karte to awar use value null dete hai to 
// ye null he print karta keh keh iske under ek value to hai per pta nahe kye value hai





