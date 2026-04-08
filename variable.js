// DECLARING VARIABLES AND ASIGNING VALUES

// PRIMITIVE VALUES

//  for values that can change, and that can be reassigned and redeclared
var myName = "Tomi";
console.log(myName);

// for values that can change,and that can be reassigned but cannot be redeclared
let myAge = 30;
console.log(myAge);

// for permanent values
const myHeight = 5;
console.log(myHeight);

// REASSIGN VALUES
var myName = "David";
console.log(myName);

myName = "Dami";
console.log(myName);

myAge = 26;
console.log(myAge);

let myBoolean = true;
console.log(myBoolean);

// Cannot redeclare and reassign
// myHeight = 2;
// console.log(myHeight);

// Non primitive data types
let myObject = {myName: "John", age : 30, isStudent: true};
console.log(myObject.age);

let myArray = ["Rice", 41, true, myObject, ["Jeremy", "Jane"]]