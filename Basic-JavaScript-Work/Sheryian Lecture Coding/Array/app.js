// Array Method

let array = [1,2,3,4,5,6,9,10]
array.splice(2,1);

let arr = [1,2,3,4,5,6]
// let newarr = arr.slice(1,3)


let newarr = arr.reverse()

// sort method
let num = [1,25,6,90,4,3,40]
let newnum = num.sort(function (a,b){
    return a-b
})
console.log(newnum)

// forEach method.....................
console.log("forEach method")
let x = [10,40,50,30,20]
x.forEach(function (val){
    console.log(val+ 5)
})
// map method.......................
let y = [10,40,50,30,6,7, 9,20]
let newy = y.map(function(val){
    if(val > 10)  return val;
})


// Destructuring, spread operator
let arr1 = [1,2,3,4,5,6]
let newarr1 = [a,b, ,d] = arr1;



