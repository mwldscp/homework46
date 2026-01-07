// Блок 1
// const arr1 = [1, 2, 3, 4, 5];
// const updatedArr1 = arr1.reduce((acc, current) => {
//     return [...acc, current * 2]
// }, []);
// console.log(updatedArr1);
// ----------------------------------

// const arr2 = [10, 15, 20, 25, 30];
// const updatedArr2 = arr2.filter(item => item > 18);
// console.log(updatedArr2);
// ---------------------------------

// const fruits = ['apple', 'banana', 'orange'];
// const foundEl = fruits.find(fruit => fruit == 'banana');
// console.log(foundEl);
// ----------------------------------

// const roles = ['admin', 'user', 'moderator'];
// const containsAdmin = roles.includes('admin');
// console.log(containsAdmin);
// -----------------------------------

// const arr3 = [1, 2, 3];
// if(arr3.length > 0){
//     console.log("Массив не пустой")
// }else(console.log("Массив пуст"));
// ----------------------------------

// Блок 2 — логика и проверки

const nums = [5, 10, 15];
const numsSum = nums.reduce((accNum, currNum) => accNum + currNum, 0);
console.log(numsSum); //30
// ---------------------------------

const numbers = [3, 7, 12, 4];
const checkNumber = numbers.some(value => value > 10);
console.log(checkNumber); //true
// --------------------------------

const arr4 = [8, 12, 15];
const checkAllNumbers = arr4.every(num => num > 5);
console.log(checkAllNumbers); //true
// -------------------------------

const colors = ['red', 'green', 'blue'];
console.log(colors.indexOf('green')); //1
// ------------------------------

const arr5 = [1, 2, 3, 4, 5];
const updatedArr5 = arr5.filter(item => {
    return item > 1 && item < 5
});
console.log(updatedArr5); //[2, 3, 4]


// Блок 3 — работа с объектами

const users = [
  { name: 'Alex', age: 17 },
  { name: 'John', age: 21 },
  { name: 'Kate', age: 19 },
];

const adults = users.reduce((acc, curr) => {
    if(curr.age >= 18){
        acc.push(curr.name)
    };
    return acc;
}, []);
console.log(adults);
// ---------------------------------

const fruits = ['apple', 'banana', 'apple', 'orange', 'banana'];
const res = fruits.reduce((accum, fruit) => {
    accum[fruit] = (accum[fruit] || 0) + 1;
    return accum;
}, {});
console.log(res);
// --------------------------------

const arr6 = [10, 3, 25, 7];
console.log(arr6.sort((a, b) => a - b));
// -------------------------------

const arr7 = [1, [2, [3, 4]]];
console.log(arr7.flat(Infinity));
// ------------------------------

const products = [
  { id: 1, name: 'TV' },
  { id: 2, name: 'Phone' },
  { id: 3, name: 'Laptop' },
];
const productIndex = products.findIndex(porduct => porduct.id == 2);
console.log(productIndex);

// Блок 4 — продвинутый уровень

const arr8 = [1, 2, 3, 4, 5, 6];
const result = arr8.reduce((acc, value) => {
    if(value % 2 === 0){
        acc += value * 10;
    };
    return acc;
}, 0);
console.log(result);
// -----------------------------

const arr9 = [1, 2, 2, 3, 4, 4, 5];
const updatedArr9 = arr9.filter((value, i, self) => {
    return self.indexOf(value) == i;
});
console.log(updatedArr9);
// -------------------------------

const orders = [
  { id: 1, status: 'done' },
  { id: 2, status: 'pending'},
  { id: 3, status: 'done' },
];
const checkOrder = orders.some(request => request.status == 'pending');
console.log(checkOrder); //true
// ---------------------------------

const people = [
  { name: 'Alex', city: 'Bishkek' },
  { name: 'John', city: 'Osh' },
  { name: 'Kate', city: 'Bishkek' },
];

const byCity = people.reduce((acc, person) => {
    acc[person.city] = acc[person.city] || [];
    acc[person.city].push(person);
    return acc
}, {});
console.log(byCity);
// ---------------------------------

const numbers1 = [1, 2, 3];
const newNumb = [4];
const newArr = numbers1.concat(newNumb);
console.log(newArr);
// ---------------------------------


const users1 = [
  { id: 1, name: "Alex", age: 20 },
  { id: 2, name: "John", age: 25 },
  { id: 3, name: "Anna", age: 20 },
  { id: 4, name: "David", age: 40 },
  { id: 5, name: "Tariel", age: 24 },
  { id: 6, name: "Amantur", age: 40 },
];

const groupedUsers = users1.reduce((accum, user) => {
    accum[user.age] = accum[user.age] || [];
    accum[user.age].push(user);
    return accum;
}, {});
console.log(groupedUsers);