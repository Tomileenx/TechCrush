// For loops

for (let i = 0; i < 5; i++) {
    console.log(i);
}


// for (let i = 0; i <= 100; i++) {
//     console.log(i);
// }

let arrayOfNames = ["John", "Jane", "Jessica", "Jordan", "Jeremy"];

for (let i = 0; i < arrayOfNames.length; i++) {
    console.log(arrayOfNames[i]);
}

for (let arr of arrayOfNames) {
    console.log(arr);
}

for (let greeting = 0; greeting < 3; greeting++) {
    console.log("Hello World");
}

for (let x = 2; x <= 26; x*=2) {
    console.log(x);
}