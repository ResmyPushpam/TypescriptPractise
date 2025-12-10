"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function CalculateTotalPrice(items) {
    if (!items || !Array.isArray(items)) {
        return 0;
    }
    let total = 0;
    for (const item of items) {
        total += item.quantity * item.unitprice;
    }
    return total;
}
const cart1 = [
    //{name:"Banana",quantity:5, unitprice:0.5},
    { name: "Banana", quantity: 5, unitprice: 0.5 },
    { name: "Apple", quantity: 7, unitprice: 0.75 },
    { name: "Orange", quantity: 5, unitprice: 0.6 }
];
console.log("Total price:", CalculateTotalPrice(cart1));
//# sourceMappingURL=dataProcessor.js.map