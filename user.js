const user = {
    name: "John Doe",
    age : 30 ,
    isActive: true,
};
function displayUser(u) {
    console.log(`Name :${u.userName}`);
    console.log(`Age:${u.age}`);
    console.log(`Active:${u.activeStatus}`);
}
displayUser(user);