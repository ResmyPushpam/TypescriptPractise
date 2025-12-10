"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function greetUser(user) {
    console.log(`Welcome ${user.name}`);
    console.log(`We sent confimration to email ${user.email}`);
}
const user1 = {
    name: "resmypushpam",
    email: "resmypushpam@gmail.com"
};
const user2 = {
    name: "John",
    email: "John@gmail.com",
    age: 30,
    isAdmin: true
};
console.log(user1);
console.log(user2);
greetUser(user1);
greetUser(user2);
//# sourceMappingURL=excercise3.js.map