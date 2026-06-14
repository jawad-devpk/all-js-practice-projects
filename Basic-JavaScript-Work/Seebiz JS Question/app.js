//Q No.1 => Write a JavaScript program that takes three numbers and uses nested if...else statements to determine which one is the largest.

// Example
// Input: let a = 15, b = 42, c = 27;
// Output: "The largest number is 42."

let a = 15;
let b = 42;
let c = 27;
if(a >= b && a >= c){
  console.log("The largest number is", a)
} else if(b > a && b > c){
  console.log("The largest number is", b)
}else{
  console.log("the largest number is", c)
}

//Q No.2 => Student Grade Evaluation
// 👉 Problem: Write a program that takes a student's marks (0–100).

// If marks are >= 50, the student passes, otherwise fails.
// If the student passes:
// If marks are >= 90, grade is "A".
// Else if marks are >= 75, grade is "B".
// Else grade is "C".


let number =60;

if(number >= 50){
  console.log("student pass")
  
  if(number >= 90){
    console.log("Grade A")
  } else if(number >= 75){
    console.log("Grade B")
  } else {
    console.log("Grade c")
  }
  
}else{
    console.log("You are fail")
  }

