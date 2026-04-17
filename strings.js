// length property
let stringText = "This is a class on string methods";
console.log(stringText.length);

// to capital letters with the method to uppercase
let capitalLetter = stringText.toUpperCase();
console.log(capitalLetter);

// to small letters with the method to lowercase
let smallLetters = stringText.toLowerCase();
console.log(smallLetters);


// trim white spaces in string
let str = "   Hello World   ";
let removeSpace = str.trim();
console.log(removeSpace);

// trim whites spaces from the start
let removeFrontSpace = str.trimStart();
console.log(removeFrontSpace);

// trim whites spaces from the end
let removeBackSpace = str.trimEnd();
console.log(removeBackSpace);

// index of to get the postion of a letter or character in a string
let userEmail = "tijani@gmaail.com";
let emailIndex = userEmail.indexOf("@");
console.log(emailIndex);

// includes methods to check whether something exists, returns a true or false
let emailContainsAt = userEmail.includes("@");
console.log(emailContainsAt);

// startWith and endWith returning a true or false
let userName = "techCrush Billy 4";
let isStartWith = userName.startsWith("techCrush");
console.log(isStartWith);

let isEndsWith = userName.endsWith("4");
console.log(isEndsWith);

// slice and substring
let testString = "my name is Tomi";
let slicedString = testString.slice(-4);
let subsString = testString.substring(-5);

console.log(slicedString);
console.log(subsString);

// repalce and replaceAll
// let textExample = "Tomi is a techie. Tomi loves coding and Tomi loves learning.";
// let replacedText = textExample.replace("Tomi", "He");
// let replacedAllText = textExample.replaceAll("Tomi", "He");

// console.log(replacedText);
// console.log(replacedAllText);



// // Class work
// const msg = "Hello, WORLD!  ";
// let removeWhiteSpace = msg.trim();
// let startWithHello = msg.startsWith("Hello");
// let contains = msg.includes("Hello");
// let endWithWorld = msg.endsWith("WORLD!")
// let capital = msg.toUpperCase();
// let small = msg.toLowerCase();
// let indexPoint = msg.indexOf("WORLD");
// let replaces = msg.replace("WORLD", "Nigeria");
// let replacesAll = msg.replaceAll("L", "1");
// let getWord = removeWhiteSpace.substring(3, 8);

// console.log(removeWhiteSpace);
// console.log(startWithHello);
// console.log(endWithWorld);
// console.log(contains);
// console.log(capital);
// console.log(small);
// console.log(indexPoint);
// console.log(replaces);
// console.log(replacesAll);
// console.log(getWord);

// // split 
// let sentence = "LANGUAGES: JavaScript Python Java C++";
// let splitSentence = sentence.split(" ");
// console.log(splitSentence);

// let strng = "Coding is fun";

// let word = strng.slice(0, 6);
// console.log(word)

// // split convers a string into an array
// const colors = "red, green, yellow, blue";
// const comma = colors.split(", ")
// console.log(comma);

// // join converts an array back into a string
// const joined = comma.join(" / ");
// console.log(joined);

// const url = "/api/v1/users";
// const splash = url.split("/");
// console.log(splash);

// const indexOfV1 = splash[2];
// console.log(indexOfV1);

let strng = "Coding is fun";
let fun = strng.substring(10, 13);
console.log(strng.slice(-6));