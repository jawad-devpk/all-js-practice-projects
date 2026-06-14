function secret() {

  return function() {
  let password = "12345"; // private variable
    console.log ("Your password is hidden:" + password);
    password++;
    console.log ("Your password is hidden:" + password);
  }; 
}           
secret();
secret()();
secret()(); 
secret()();

let newarr =secret();
newarr();    // 12345
newarr();    //123456
newarr();   //1234567
newarr();   //12345678
newarr();   //123456789
newarr();   //1234567890



// const mySecret = 
// mySecret(); // "Your password is hidden"
// console.log(password);

//❌ Error — direct access nahi










// let a = prompt("Enter Your Password :")
// let pws = 123;
// if(pws === a){
//     console.log("Password succeful")
// }else{
//     console.log("Password wrong")
// }

// let z = prompt("Enter Password :")
// let input=parseInt(z);
// let password = 1234;
// // console.log(typeof password)
// if(password == input){
//     console.log("Password succeful")
// } else{
//     console.log("Password wrong")
// }


let password = 1234
let newpassword = false;
while(newpassword == false){ 
    let a = prompt("Enter Password :");
    let input = parseInt(a);
    if(password == a){
        console.log("succfule");
        break;
    }else{
      console.log("password wrong try again");  
    }
}


