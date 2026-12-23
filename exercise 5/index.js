"use strict";
function echo(input) {
    return input;
}
// String
const myname = echo("Ibrahim");
console.log(myname);
// Number
const age = echo(25);
console.log(age);
// Array
const numbers = echo([10, 20, 30]);
console.log(numbers);
// Object
const user = echo({
    id: 1,
    name: "Ibrahim"
});
console.log(user);
console.log(user.name);
// String
const result1 = {
    status: "success",
    data: "Data received successfully"
};
// Object
const result2 = {
    status: "success",
    data: {
        id: 1,
        name: "Ibrahim"
    }
};
console.log(result1.data);
console.log(result2.data.name);
function first(items) {
    return items[0];
}
// Numbers
const firstNumber = first([10, 20, 30]);
console.log(firstNumber);
// Strings
const firstString = first(["Apple", "Banana", "Orange"]);
console.log(firstString);
// Objects
const firstUser = first([
    { id: 1, name: "Ibrahim" },
    { id: 2, name: "Ahmed" }
]);
console.log(firstUser);
console.log(firstUser.name);
