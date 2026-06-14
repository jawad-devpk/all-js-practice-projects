
//charAt Method
let name = "jawad Ahmad"
console.log(name.length)
console.log(name.charAt(0))
console.log(name.charAt(2))

//trim
let a = "       Hello world  "
let b = a.trim()
console.log(a)
console.log(b)
//console.log(a.trimEnd())


//Replace
let city = "lahore islamabad"
console.log(city.replace("lahore" , "peshawar"))

let lang = "javascript java"
console.log(lang)
console.log(lang.replace("javascript java","Python C++"))


let fruite = "Apple is red. Apple is sweet. Apple is a fruite"
console.log(fruite)
console.log(fruite.replaceAll("Apple","Mango"))

//concate () Method
let str = "hello"
let strr = "world"
let newstr = str.concat(" ",strr);
console.log(newstr)

let str1 = "hello world"
let str2 = "javascript"
let result = str1.concat(" ",str2)
console.log(result)

//include() Method
let names = "Jawad Khan Akram"
console.log(names.includes("Jawad"))
console.log(names.includes("Akram"))
console.log(names.includes("aslam"))

let num = "1,2,3,4,5"
console.log(num.includes(9))

//split Method
let sentence = "welcom to javascript"
console.log(sentence.split())

let nameadd = "jawad ahmad from kpk"
console.log(nameadd.split(" "))
console.log(nameadd.split(""))

//Join Method
let fruites = ["apple","banana","mango"]
console.log(fruites.join())

let allcity =["lahore","peshwar","islamabad","kpk"]
console.log(allcity.join(" "))

let allname = ["jawad","ahmad","khan","akram"]
console.log(allname.join(" "))

//Join array ko string mai convert karta hai

//repeat
let country = "pakistan"
console.log(country.repeat(4))









    