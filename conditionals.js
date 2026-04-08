// if else statements
let age = 15;

if (age >= 18) {
    console.log("Welcome to club 9ja");
} else {
    console.log("Sorry, you're not allowed to enter");
}

let gender = "Female"

if (gender === "Female") {
    console.log("Welcome to the lady's section");
} else if (gender === "Male") {
    console.log("Welcome to the men's section");
} else if (gender === "Binary"){
    console.log("Welcome to the no-binary section");
} else {
    console.log("Tell us what you are");
}


let username = "Esther";
let password = "Password123";

// AND, OR are logical operators

if (username === "Esther" && password === "Password123") {
    console.log("Login Successful");
} else if (username === "Esther" && password !== "Password123") {
    console.log("Incorrect password");
} else {
    console.log("Login failed");
}

if (age >= 18) {
    console.log("Your're allowed to vote");
} else {
    console.log("Sorry, you're not allowed to vote");
}