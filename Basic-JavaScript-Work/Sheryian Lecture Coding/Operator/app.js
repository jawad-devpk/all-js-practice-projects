

let x = 10;
let z = 20;
if(x > 5 && z < 25){
    console.log("A");
} else{
    console.log("B")
}

let isAdmin = true;
let isloggedIn = false;
if(isAdmin || isloggedIn){
    console.log("Access granted")
} else{
    console.log("Access dinied")
}

let temp = 35;
if (! (temp < 30)){
    console.log("Hot")
} else{
    console.log("Pleasent")
}

let a = 0;
if(a){
    console.log("Truthey")
} else{
    console.log("Falsy")
}

let score = 75;
let grade = score >=90 ? "A" : score >= 70 ? "B" : score >= 60 ? "C" : "Fail";
console.log(grade)

let point = 20;
let statue = point > 100 ? "Good" : point > 50 ? "Seilver" : 'Bronze';
console.log(statue)

let islogedin = true;
let hastoken = false;
let access = islogedin && hastoken ? "Allow" : "Deny";
console.log(access)

let j = 5;
j++;
console.log(j)

let k = 7;
++k;
console.log(k)

let i= 3;
let y = i++;
console.log(i , y)

let p = 12;
let q = ++p;
console.log(p , q)     

let c = 20;
console.log(c--)
console.log(c)

let n= 5
let result = n++ + ++n
console.log(result)