

// Q8. Ask the user for a number and print wether each number form
// 1 to that number is even or odd.
// e.g 1 is odd and 2 is even

// let value = prompt("give a number")
// for(let i = 1; i<= 10; i++){
//     if(i%2 === 0){
//         console.log(`${i} is even`)
//     }else{
//         console.log(`${i} is odd`)
//     }
// }

//Q9.Count how many numbers between 1 to 100 are divisible by both 3 and 5.
console.log("1 to 100 number divisible both 3 and 5")
for(let i = 1; i<=100; i++){
    if(i%3 === 0 && i%5 === 0){
        console.log(i)
    }
}

// stop at first multiple of 7
//write a loop from 1 to 100 that:
//      print each number
//      stop completly when it finds the first  number divisible by 7
console.log("first number divisible by 7")
for(let i = 1; i<=100; i++){
    console.log(i)
    if(i%7 === 0){
        break;
    }
}


//skip multiplies by of 3
//write a loop from 1 to  20 that:
//      skips number divisible by 3
//      print all others
//      use continue
// out put:
// 1,2,4,6,8,10,12........(no 3,9.....)
console.log("skip number divisible by 3")
for(let i = 1; i <= 20; i++){
    if(i%3 === 0) continue;
        console.log(i)
    
}