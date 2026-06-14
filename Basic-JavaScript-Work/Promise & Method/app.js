// let pr = new Promise  ((resolve , reject) =>{
//   let num = 98;
//   if(num % 2 == 0){
//     resolve("Number is even")
//   } else{
//     reject("Number is Odd")
//   }
// })
// //pr
// .then((result)=>{
//   console.log(result)
// })
// .catch((error)=>{
//   console.log(error)
// })
// //..........................................................
// let loaddata = new Promise ((res , rej)=>{
//   setTimeout(()=>{
//     let succes = false;
//     if(succes){
//       res("data load...")
//     }
//     else{
//       rej("data fail...")
//     }
//   }, 2000)
// })
// .then((res)=>{
//   console.log(res)
// })
// .catch((err)=>{
//   console.log(err)
// })
// //...............................................................
// let prom = new Promise ((a,b)=>{
//  let ok = true;
//  setTimeout(()=>{
//    if(ok){
//      a("sucess")
//    }
//    else{
//      b("Faild")
//    }
//  }, 3000)
// })

// .then((resultofa)=>{
//   console.log(resultofa)
// })
// .catch((resultofb)=>{
//   console.log(resultofb)
// })
// //............................................................
// let checklogin = new Promise ((resolve , reject)=>{
//   let islogin = false;
//   if(islogin){
//     resolve("User logged in")
//   } else{
//     reject("User not logged in")
//   }
// })

// .then((log)=>{
//   console.log(log)
// })
// .catch((notlog)=>{
//   console.log(notlog)
// })
// //................................................
// let dotask = new Promise((resol , rejec)=>{
//   setTimeout(()=>{
//     console.log("Task Done")
//   },5000)
// })

//........................................................
//..........................................................
// let p1 = Promise.resolve(10)
