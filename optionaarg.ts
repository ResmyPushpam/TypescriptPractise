function my_concat(a:string,b ?:string,c:string="team"){
    //b is optional and c is default
    //function my_concat(a:string,b:string,c?:string){
    return a+b+c;
}
var result =my_concat("hi","hello","George");
console.log(result)