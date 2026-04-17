let obj = {
    name : "Esther",
    age : 20,
    country : "Nigeria"
}

console.log(obj);


let studentInfo = {
    name: "Jide Baba",
    age: 21,
    department: "Computer Science",
    isEnrolled: true
}

console.log(studentInfo.age);
// destructuring
const {name, age, department, isEnrolled} = studentInfo;
console.log(name);
console.log(age);
console.log(department);
console.log(isEnrolled);

// renaming keys
let {name : fullname} = studentInfo;
console.log(fullname);

let profile = {name: "Ada", age: 22};

// spread operator used to copy and add new properties into a new object;
let updatedProfile = {
    ...profile,
    city: "Abuja"
}

console.log(updatedProfile);


const user = {
    name : "Esther",
    password: "12345",
    isFemale: true,
    city: "Lagos",
    age: 25
}

// for in - use to loop over the keys in a object
for (let key in user) {
    // getting the keys with the for in
    console.log("these are the keys : " + key)

// getting the values with the for in
    console.log("these are the values :" + user[key])
}

console.log(Object.keys(user))
console.log(Object.values(user))
console.log(Object.entries(user))

// for of 
for (let value of Object.values(user)) {
    console.log(value);
}