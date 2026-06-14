// asynchronous
// function    ok(){
//     console.log("hello1...")
// }
// setTimeout(ok, 2000)


// console.log("one")
// console.log("two")

// setTimeout(() => {
//     console.log("hello2..........")
// }, 3000);

// console.log("three")
// console.log("four")

// // callback
// function sum(a,b){
//     console.log(a+b)
// }
// function calculator(a, b , ok){
//     ok(a,b );
// }
// calculator(3,3, (a , b)=>{
//     console.log(a + b)
// });

// //...................................
// function getdata(dataid){
//     setTimeout( ()=>{

//         console.log("data", dataid)
//     },1000)
// }

// promises in js...................................................................

console.log("Promises in javascript.....................")

let promise = new Promise((resolve , reject) => {
    console.log("i am promise")
    // resolve("success")
    reject("some error")
});