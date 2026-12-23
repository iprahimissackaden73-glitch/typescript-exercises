function echo<T>(input: T): T {
    return input;
}

// String
const myname = echo<string>("Ibrahim");
console.log(myname);

// Number
const age = echo<number>(25);
console.log(age);

// Array
const numbers = echo<number[]>([10, 20, 30]);
console.log(numbers);

// Object
const user = echo<{ id: number; name: string }>({
    id: 1,
    name: "Ibrahim"
});

console.log(user);
console.log(user.name);

interface ApiResult<T> {
    status: string;
    data: T;
}

// String
const result1: ApiResult<string> = {
    status: "success",
    data: "Data received successfully"
};

// Object
const result2: ApiResult<{ id: number; name: string }> = {
    status: "success",
    data: {
        id: 1,
        name: "Ibrahim"
    }
};

console.log(result1.data);
console.log(result2.data.name);

function first<T>(items: T[]): T {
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