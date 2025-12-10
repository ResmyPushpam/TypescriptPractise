interface UserProfile{
    name: string;
    age: number;
    isactive :boolean;
}
const user5: UserProfile ={
    name:"Jane Doe",
    age:25,
    isactive:false
}
function displayUser3(u :UserProfile):void{
    console.log(`Name is ${u.name}`);
    console.log(`Age is ${u.age}`)
    console.log(`Active is ${u.isactive}`)
}
displayUser3(user5);