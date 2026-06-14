// Q.No-1 Create and array with 3 fruits and print the second fruite.
let fruite = ["apple", "banana", "mango"]
let fruits =  fruite.slice(1,2)
console.log(fruits)

// Add  "mango" at the end and "pineapple" at the begining of this array.
let fr = ["apple", "banana", "mango"]
fr.push('mango')
fr.unshift("pineapple")
console.log(fr)

//Replace "Banana" with "Kiwi" in the array above
let frut = ["apple", "banana", "mango"]
frut.splice(1,1,"Kiwi")
console.log(frut)

// what is the difference b/w .push() and .unshift()?.........................
//.push() array kai last mai element ko add karta hai.. awar .unshift() array
// k start mai element ko add karta hai.

//Remove the last item from this array usaing a method:
let numbers = [1,2,3,4]
numbers.pop()
console.log(numbers)

//Insert "red"  and "blue" at index 1 in this array:
let colors = ["Green" , "Yellow"];
colors.splice(1,0,"red", "blue");
console.log(colors)

//Extract only the middle 3 elements from this array.
let item = [1,2,3,4,5,6]
let item1 = item.slice(1,4)
console.log(item1)

//Sort this array alphabetically and then reverse it.
let names = ["jawad" , "khan" , "imran" ,"ahmad" , "aslam"]
names.sort().reverse()
console.log(names)

//use .map() to square each number:
let num = [1,2,3,4]
let newnum = num.map(function(val){
    return val * val
})
console.log(newnum)

// Use .filter() to keep numbers greater than 10.
let ar =  [3,4,7,10,23,14,15,30]
let newar = ar.filter(function(val){
    if(val > 10) return val
})
console.log(newar)

// Use .reduce() to  find the sum of this array.
let a = [10,20,30]
let b = a.reduce(function(acc , value){
    return acc + value;
} , 0)
console.log(b)

// use .find()  to get the first number less than 10.
let array = [12, 3, 4,15,5,8,20];
let newarray = array.find(function(v){
    return v < 10;
})
console.log(newarray)

// use .some() to  check if any student has scored below 35.
let student = [50,30, 55, 80 , 20]
let newstudent = student.some(function(val){
    return val < 35
})
console.log(newstudent)

// use .every() to check if all numbers are even:
let Array = [2,4,6,8,10]
let newArray = Array.every(function(values){
    return values % 2 == 0
})
console.log(newArray)

// Destructure this array to get firstName and LastName 
let fullName = ["Jawad" , "Ahmad"];
let [firstName , lastNmae ] = fullName;
console.log(fullName)

// Merge two array using spread operator.
let x = [1,2];
let y = [3,4];
let z = [...x , ...y]
console.log(z)

// Add "india" to the start of this array using spread.
let contries = ["USA" , "UK"];
contries = ["India", ...contries];
console.log(contries)

// Clone this array properly (not by reference).
let arr = [1,2,3]
let arr2 = [...arr]
console.log(arr2)