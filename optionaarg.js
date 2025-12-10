"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function my_concat(a, b, c = "team") {
    //b is optional and c is default
    //function my_concat(a:string,b:string,c?:string){
    return a + b + c;
}
var result = my_concat("hi", "hello", "George");
console.log(result);
//# sourceMappingURL=optionaarg.js.map