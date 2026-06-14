// Question No.1
// Declare your name as string and print its length in js.

let name = "Jawad Ahmad"
console.log(name)
console.log(name.length)

//Question No.2
// Declare your first name as a string and print its first character

let firstName = "Jawad"
console.log(firstName)
console.log(firstName[0])
console.log(firstName.length)
console.log(firstName[4])

//Question N0.3
// what are lengths of an empty string & a string with a single space.

let empty = "";
console.log(empty.length)

let space = " "
console.log(space.length)


let pencilePrice = 10;
let erasorPrice = 5;
//console.log("the totale price is :", pencilePrice + erasorPrice ,"Rupies.")
//let output = "The totale price is :" +  (pencilePrice + erasorPrice)  + "Rupies."

// agar ye ham template literals per kare to hame ye double coat awar comma + breaket
// nahe laga perta
let output = `The totale price is ${pencilePrice + erasorPrice} Rupies`;
console.log(output)

let a = 10;
console.log(a++);
console.log(++a);

