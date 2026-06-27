"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const chaai = {
    name: "maalaChai",
    price: 20,
    isHot: true,
};
/*
    name: string;
    price: number;
    isHot: boolean;
*/
let tea;
tea = {
    name: "gignger",
    price: 25,
    isHot: true,
};
const adrakChai = {
    name: "adrakchai",
    price: 12,
    ingridents: ["ginger", "tea leaves"],
};
let smallCup = { size: "200ml" };
let bigCup = { size: "500ml", material: "steel" };
smallCup = bigCup;
const coffe = { brewTime: 5, beans: "arabic" };
const chaiBrew = coffe;
const u = {
    username: "chai",
    password: "123",
};
const updaeChai = (updates) => {
    console.log("Updating cahi with", updates);
};
updaeChai({ price: 25 });
updaeChai({ isHot: false });
updaeChai({});
const placeOrder = (order) => {
    console.log(order);
};
placeOrder({ name: "masala chai", quantity: 2 });
const chaiInfo = {
    name: "lemonTea",
    price: 12
};
//# sourceMappingURL=objectTs.js.map