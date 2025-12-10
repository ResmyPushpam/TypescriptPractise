class Student{
    name: string;
    age: number;
    studentCount:number =0;

    constructor(name:string,age:number){
        this.name= name;
        this.age= age;
        }
    printName(){
        console.log(`Nameof the student is :${this.name}`)
    }
}
const s1 = new Student("JAck",26)
console.log(s1.studentCount)

s1.printName()