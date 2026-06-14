
//Creat and array with 3 fruits and  print the second fruit.
let fruit = ["apple","banana","mango"]
let fruit2 = fruit.splice(1,1)
console.log(fruit2)

//Add "mango" at the end and "Pineapple" at the beginning of this array.
fruit2.push("mango")
fruit2.unshift("pineapple")
console.log(fruit2)

// replace "Banana" with "Kiwi" in  the  array above.
let fruits = ["apple" ,"Banana"]
fruits.splice(1,1,"Kiwi")
console.log(fruits)

//What is the difference between .push() and .unshift()?
// push array k last mai Element ko add karta hai.
// unshift start mai Element ko add karta hai.


//Remove the last item  from this array using a method:
let number = [1,2,3,4]
number.pop()
console.log(number)

//Insert "Red" and "Blue" at index 1 in this array:
let colors = ["Green" , "Yellow"]
colors.splice(1,0,"Red","Blue")
console.log(colors)

// Extract only the middle 3 Element from this  array
let item  = [1,2,3,4,5,6]
let item1 = item.slice(2,5)
console.log(item1)

//Sort this array alphabetically and then reverse it.
let names = ["Zara" ,"Arjum" , "Mira" , "Bhavya"];
names.sort().reverse();
console.log(names)

//Use .map()  to square each number:
let arr = [1,2,3,4]
let newarr = arr.map(function (val){
    return val*val
})
console.log(newarr)

//Use .filter() to  keep  numbers greater than  10:
let arrr = [5,12,8,20,3]
let newarrr = arrr.filter(function (value){
    if(value >10) return value;
})
console.log(newarrr)

// use .reduce() to  find the sum of this array:
console.log("some methods.....")
let add = [10,20,30]
let sum = add.reduce(function(acc, val){
    return acc+val
}, 0);
console.log(sum)

// Use .find() to get the first  number less than 100:
console.log("find methos...............")
let Array = [12,15,3,8,20]
let ans = Array.find(function (val){
    return val < 10;
})
console.log(ans)

// Use .some() to check if any student has scored below 35:
console.log(".some method............")
let ar = [ 45, 60,28,  90]
let newar = ar.some(function (val){
    return val <35;
})
console.log(newar)

//Use .every() to check if all numbers are even:
console.log(".every mthod..............")
let even = [2,4,6,8,10]
let evenresult = even.every(function(val){
    return val % 2 == 0 ;
})
console.log(evenresult)

// Destructure this array to get firstName and lastName
let fullName = ["Harsh" , "Sharma"]
let [firstName, lastName] = fullName 
// console.log(fullName)

// Merge two array using  spread operator:
console.log("spread operator")
let a = [1,2]
let b = [3,4]
let c = [...a,...b]
console.log(c)