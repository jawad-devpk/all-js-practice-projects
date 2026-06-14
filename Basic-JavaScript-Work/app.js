// var let const

// var a;
// var a = 12;
// let a;
// let a = 12;
// const a= 12;

// declaration and initialization
// var a; // declare karna
// var a = 10; // declare and initialize

//var a = 10;
//jab b varaible ham banate who window mai add hota hai
//function scoped hota hia
//aap firse declare kr skte ho same name and error nahe aayega



//scope (global, block ,functional)


// Temporal Dead Zone


// Hoisting

// Hoisting -> ek varible ko jab js main banate hai to wo varibale do hisso main
// toot jaata hai and uska declare part uper chala jaata hai and uska initialization
// part neeche reh jata hai.


//console.log(a);
//let a = 10;

//var -> hoist -> undefined
//let -> hoist -> X
//const -> hoist -> X

//Q.No-1
// console.log(nm);
// var nm = "Jawad";

//Q.No-2
//console.log(age);
//let age = 25;

//Q.No-3
//var x = 1;
//{
//  var x = 2;
//}
//console.log(x);

//Q.No-4
//let a = 10;
//{
//    let a = 20;
//    console.log("Inside:", a);
//}
//console.log("Outside:", a);//



// Data Types 
// data ka types

//Primtive -> aise  saari values jinko copy karne per tumhe ek real copy mil gaaye
// sting, number, boolean, null, undefined, symbol, bigint

//Non-Primptives
// reference -> inko copy karne per real copy nahi melegi but aapko reference 
// milega parent ka
// arrays, objects, function
// []        {}       ()

let a =[1,2,3];
let b = a;