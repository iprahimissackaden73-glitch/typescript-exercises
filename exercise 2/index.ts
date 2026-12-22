 
 let myname : string [] = ["Alice", "Bob", "Charlie", "David"];
console.log(myname);
const myage : number [] = [25, 30, 35, 40];
console.log(myage);
const mycity : string [] = ["New York", "Los Angeles", "Chicago", "Houston"];
console.log(mycity);
const isStudent : boolean [] = [true, false, true, false];
console.log(isStudent);

const myhobbies : string [] = ["reading", "traveling", "cooking", "swimming"];
console.log(myhobbies);


const product : string [] = ["laptop", "phone", "tablet", "monitor"];
console.log(product);

 type City = {
  city: string;
  latitude: number;
  longitude: number;
};

const myCity: City = {
  city: "Mogadishu",
  latitude: 2.0469,
  longitude: 45.3182,
};

console.log(myCity);