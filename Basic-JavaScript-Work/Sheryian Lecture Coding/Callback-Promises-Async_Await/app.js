// synchronous / asynchronous

// console.log("hey1")
// console.log("hey2")
// setTimeout(()=>{
//     console.log("hey3")
// },1000)
// console.log("hey4")

// callback pattern and cahllback hell

// function kuchDerBaadChalunga(fnc){
//     setTimeout(fnc, Math.floor(Math.random()*20) * 1000);
// }
// kuchDerBaadChalunga(function(){
//     console.log("hye......");
// })

// callbck hell
// function profilelekarAo(username , cb){
//     setTimeout(() => {
//         console.log(`profile fetched of ${username}`) 
//         cb(username)      
//     }, 2000);
// }

// profilelekarAo("jawad", function(profiledata){
//     console.log(profiledata)
// })


// Promise : resolve , reject , then, catch
let pr1 = new Promise (function(resolve , reject){
    setTimeout(()=>{
        let randomNo = Math.floor(Math.random() * 10)
        if(randomNo > 5){
            resolve("resolve with : " +  randomNo)
        } 
        else{
            reject("reject width " + randomNo)
        }
    },2000)
});

pr1
.then(function(result){
    console.log(result)
})
.catch(function(error){
    console.log(error)
})