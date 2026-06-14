
//Question No.1
// Create a number varibale num with some value. Now print "good" if the number is divisible by 10 and print "bad" if it is not.

let num = 40;
if(num% 10 === 0){
    console.log("Good")
} else{
    console.log("bad")
}




//Question No.2
//Write a switch statement to print the months in a quarter.
//Months in Quarter 1: January , Febuary , March
// Month in Quarter 2:April May, June.
//Month in Quarter 3: July , August , September
//Month in Quarter 4: October , November, December
//[Use the number as the case value in switch]

let quarter =  3;
switch(quarter){
    case 1:
        console.log("January" , "Febuary" , "March");
        break;
    case  2:
        console.log("April", "May" , "June");
        break;
    case  3:
        console.log("July", "August" , "Septermber");
        break;
    case  4:
        console.log("October", "November" , "December");
        break;
    default:
        console.log("Non of the month")
}

//Question No.3
// A string is a golden string if it starts with the character 'A' or 'a' and has a total length greater than 5.
//for a given string print if it is golden or not.

let name = "Allam iqbal";
if( (name[0]) == 'a' || (name[0] == 'A') && (name.length >5) ){
    console.log("Golden string")
} else{
    console.log("Not golden string")
}