let arr = ["apple", "banana", "mango"];
let arr1 = arr.toString();
console.log(arr)
console.log(arr1)
console.log("reverse method..........................")
let num =[1,2,3,4,6,7,8]
console.log(num)
let num1 = num.toReversed();
console.log(num1)

function ok (){
  let a = [1,4,5,6,7,8,9,10];
  console.log(a)
  let b = a.reverse();
  console.log(b)
}
ok()
console.log("sort method................................");
let x = [1,2,3,4,9,7,5,90,50]
let x1 = x.sort(function (a,b){
return b - a
})
console.log(x1)

let array = [2,3,1,5,10,4,6,8]
let array1 = array.sort(function(a,b){
  return a-b
})
console.log(array1)
console.log("every method .........................")
// let even = [2,4,8,10,30]
// let checkeven = even.every(function(eval){
//   return eval % 2 == 0
// })
// console.log(checkeven)

let age = [20,90,39,50,88]
let newage = age.every(function(x){
  return x >30
})
console.log(newage)

console.log("forEach method.........................")
let color  = ["red","green","black","yellow"]
color.forEach(function(col , index){
  console.log(`the color index ${index} : ${col}`)
})
console.log(".......................................")
let obj = [
  {name : "jawad", age : 20},
  {name : "ahmad" , age: 49},
  {name : "khan" , age: 90},
  ]
obj.forEach((ok)=>{
    let hello = `my name is ${ok.name} and age is ${ok.age}`;
    console.log(hello)
  })


  console.log("forEach method.........................................")
let arrr = [20,30,10];
let total = 0;
let newarr =arrr.forEach(function(val){
  total += val
})
console.log(total)

let arrayy = [
  {name : "jawad", age : 19},
  {name : "ahmad", age : 90},
  {name : "khan" , age : 50},
  ]
  
  let newarray = arrayy.forEach(function(ok){
    console.log("my name is " + ok.name + " and my age is " + ok.age + "!")
  })


let a = [20,20,50,35,5];
let totall = 0;
let newa = a.forEach(function(val){
  totall += val;
})
console.log(totall)

console.log("with method..........................")
let name = ['jawa', 'ahmad', 'khan', 'kpk', 'lahor']
let newname = name.with(0, "jawad")
console.log(name)
console.log(newname)
console.log("delete method...........................")
const letters = [
  {name : "jawad", grade : "A"},
  {name : "imran" , grade :"B"},
  ]
  console.log(delete letters.name)
console.log(letters)
console.log("delete method...........................")
let x0 = [2,4,[5,65],[3,22],899,444,[0 , [888]],]
console.log(x0)
let newx = x0.flat()
console.log(newx)

