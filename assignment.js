// 1. ForEach
const numbers = [2, 4, 6, 8, 10];
numbers.forEach(num => console.log(num * 2));

// 2. ForEach
const names = ["Esther", "John", "Ada", "Mike"];
names.forEach(name => console.log("Hello " + name));

// 3. Map
const numbersSet = [1, 2, 3, 4, 5];
let numberSquare = numbersSet.map((num) => {
    return num * num;
});
console.log(numberSquare);

// 4. Map
const prices = [100, 200, 300];
let discountPrice = prices.map((price) => {
    return price * 0.9;
})
console.log(discountPrice);

// 5. Filter
const numbersArr = [5, 12, 8, 20, 3];
let greaterThanTen = numbersArr.filter(num => num > 10);
console.log(greaterThanTen);

// 6. Filter
const ages = [15, 22, 17, 30, 18];
let adult = ages.filter(age => age >= 18);
console.log(adult);

// 7. Filter and Map Mix
const numbersMix = [10, 15, 20, 25, 30];

// First, filter out numbers greater than 20
let filterNum = numbersMix.filter(num => num > 20);
console.log(filterNum);

// Second, double the the filtered out numbers
let numDouble = filterNum.map(num => num * 2);
console.log(numDouble);
