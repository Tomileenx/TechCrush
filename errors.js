// syntax error - arises from bad synatx (typo)
// let add = (5 + 3
// console.log(add)


// refrence error - trying to refrence a variable that doesn't exist
// console.log(name)

// type error - data type error
// let age = 25
// console.log(age.toString.length());


// try and catch

try {
    let result = 10 / 0;
    console.log(result);
    undefinedFunction();
    console.log("This line will NOT run");
} catch (error) {
    console.log("An error occurred: " + error.name, error.message);
}

console.log("The program continues error");

try {
    let ageNo = 25;
    console.log(ageNo.length())
} catch (error) {
    console.log("An error occurred: " + error.name, error.message);
}


function loadUserData(userId) {
    console.log("Starting to load data...");
    try {
        if (!userId.startsWith("BAD")) {
            throw new Error("User ID must start with BAD")
        }
        console.log("Data loaded for user: " + userId); 
    } catch(error) {
        console.log("Failed: " + error);
    } finally {
        console.log("Loading complete. Closing connection");
    }
}

loadUserData("DAD-1234");