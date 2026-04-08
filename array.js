let item1 = "milk";
let item2 = "milo";
let item3 = "rice";

let items = ["milk", "milo"]

// Array methods and higher other array methods

// for each method
let fruits = ["apple", "banana", "orange", "grape", "mango"];

fruits.forEach(function(fruit) {
    console.log("I eat " + fruit);
})

let names = ["Esther", "Nisi", "Donny", "Rita", "Rily"];

names.forEach(function(name) {
    console.log("TechCrush 2026 Cohort " + name);
})

// Map function
let scores = [30, 40, 50, 70, 90, 20];

// using arrow functions
let newScores = scores.map(score => {
    return score + 5
});
console.log(newScores);

let nameMap = names.map(name => {
    return "TechCrush Cohort 2026 " + name;
})

console.log(nameMap);

let jambScores = [200, 180, 250, 300, 150, 204];

let passMark = jambScores.filter((score) => {
    return score >= 200;
})

console.log(passMark);

let ages = [10, 20, 18, 22, 15, 12];

let adult = ages.filter((age) => age >= 18);

console.log(adult);

// Find method
const studentNames = ["john", "ada", "kolu", "john", "abby", "john"];
let found = studentNames.find((name) => {
    return name === "john"
});
console.log(found);

const cartPrices = [1500, 800, 2200, 450, 1000];
let total = cartPrices.reduce((acc, price) => {
    return acc + price;
}, 200);

console.log(total);

// push adds to the end of the array
const colors = ["red", "blue", "green"];
colors.push("Yellow");
console.log(colors);

// pop removes an item from the end of the array
colors.pop();
console.log(colors);

// shift removes the first element from an array
let firstColor = colors.shift();
console.log(firstColor);

// unshift adds elemt to the front of an array
let newColorArr = colors.unshift("Purple");
// console.log(newColorArr);
console.log(colors);


//using map to create a new array where each number is doubled
const numbers = [1, 2, 3, 4, 5];
let double = numbers.map((num) => {
    return num * 2
});
console.log(double);

// return scores greater than or equal to 300
const scores2 = [250, 300, 350, 200, 400, 180, 160];
let greater = scores2.filter((score) => {
    return score >= 300;
})
console.log(greater);

// get me sum of all items in the array
const sum = [2000, 3000, 400, 100, 600];
let totalSum = sum.reduce((acc, sum) => {
    return acc + sum;
}, 0)
console.log(totalSum);

// add green to the end of the array and remove "red" from the array
const colours = ["blue", "yellow", "red"];
colours.push("green");
console.log(colours);
let removeRed = colours.pop();
console.log(colours);


