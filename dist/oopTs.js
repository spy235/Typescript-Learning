"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class TeaMachine {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
    brew() {
        return `${this.name} tea is ready`;
    }
    getPrice() {
        return this.price;
    }
}
class MasalaTea extends TeaMachine {
    constructor(price) {
        super("Masala", price);
    }
    brew() {
        return `${super.brew()} with spices`;
    }
}
class ChaiService {
    prepare() {
        return "Preparing chai";
    }
}
const machine = new MasalaTea(20);
console.log(machine.brew());
console.log(machine.getPrice());
const service = new ChaiService();
console.log(service.prepare());
//# sourceMappingURL=oopTs.js.map