"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    name;
    age;
    studentCount = 0;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    printName() {
        console.log(`Nameof the student is :${this.name}`);
    }
}
const s1 = new Student("JAck", 26);
console.log(s1.studentCount);
s1.printName();
//# sourceMappingURL=class.js.map