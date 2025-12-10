
/*Create a new TypeScript file named `exercise3.ts`.
Define an object `user` with properties `name` (string) and `email` (string).
Declare a function `greetUser` that takes a `user` object as a parameter and logs a greeting using `user.name` and `user.email`.
Inside the function, try to access `user.address` (a property that doesn't exist). Observe how VS Code helps.
When calling `greetUser`, try passing an object that is missing the `email` property. What error do you see?
 */
interface User{
    name:string;
    email:string;
    age ?: number;
    isAdmin ?:boolean;
}

function greetUser(user:User){
    console.log(`Welcome ${user.name}`);
    console.log(`We sent confimration to email ${user.email}`);
}
const user1:User={
    name : "resmypushpam",
    email : "resmypushpam@gmail.com"
};
const user2 : User={
    name :"John",
    email: "John@gmail.com",
    age:30,
    isAdmin:true

};
console.log(user1);
console.log(user2);
greetUser(user1);
greetUser(user2);