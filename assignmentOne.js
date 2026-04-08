// TASK 1 - CREATE VARIABLES
let customerName = "Bola";
let customerAge = 25;
let bookTitle = "How to make profit";
let bookPrice = 2000;
let quantiy = 5;
let isStudent = true;

// TASK 2 -  ARITHMETIC OPERATORS
let totalPrice = bookPrice * quantiy;

// TASK3 - COMPARISON OPERATORS
let isAdult = customerAge > 18;
let isBuyingManyBooks = quantiy > 3;
let isBookFiveThousand = bookPrice == 5000;

// TASK4 - NON-PRIMITIVE DATA TYPES
const customerOrder = {
    customerName: "Busayo",
    bookTitle: "JavaScript 101",
    quantity: 4,
    totalPrice: 3000
};

// TASK5 - PRINT THE RESULTS
console.log(customerName);
console.log(customerAge);
console.log(bookTitle);
console.log(bookPrice);
console.log(quantiy);
console.log(isStudent) 
console.log("Total price is: " +  totalPrice);
console.log("Is Adult is: " + isAdult);
console.log("Is Buying many Books is: " + isBuyingManyBooks);
console.log("Is Book Five Thousand is: " + isBookFiveThousand);