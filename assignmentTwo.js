// Substring & Slice
const str = "Nigeria is awesome";

let extractNigeria = str.substring(0, 7);
console.log(extractNigeria);

let extractAwesome = str.slice(-7);
console.log(extractAwesome);

let getIs = str.slice(-10, -8);
console.log(getIs);

// Split
const names = "John, Jane, Doe";

let splitComma = names.split(",");
console.log(splitComma);

let joinSpace = splitComma.join(" ");
console.log(joinSpace);

const path = "/user/home/docs";

let splitBySlash = path.split("/");
console.log(splitBySlash);

let getHomeIndex = splitBySlash[2];
console.log(getHomeIndex);

// Mix
const email = "user@example.com";

let username = email.split("@")[0];
console.log(username);

let endsWithDotCom = email.endsWith(".com");
console.log(endsWithDotCom);

let replaceAt = email.replace("@", "AT");
console.log(replaceAt);


 
