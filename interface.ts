interface Student{
    name: string;
    age: number;
    isPromoted: boolean;
    getScore() : number;
    }
    const student1 : Student={
        name : "Tom",
        age  :12,
        isPromoted :true,
        getScore() {
            return 85;
        },
    }
    const student2 : Student={
        name : "Jerry",
        age  :13,
        isPromoted :true,
        getScore() {
            return 65+15;
        }
    }
    console.log(student1);
    console.log(student2);