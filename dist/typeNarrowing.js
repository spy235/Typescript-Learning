"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// type narrowing
function getChai(kind) {
    if (typeof kind === "string") {
        return `Making ${kind} chai ...`;
    }
    return `Chai order: ${kind}`;
}
// type narrowing
function serveChai(msg) {
    if (msg) {
        return `Serving ${msg};`;
    }
    return `Serving default masala chai`;
}
function orderChai(size) {
    if (size === "small") {
        return `small cutting chai ...`;
    }
    if (size === "medium" || size === "large") {
        return `make extra chai`;
    }
    return `chai order #${size}`;
}
class KulhadChai {
    serve() {
        return `Serving Kulhad Chai`;
    }
}
class Cutting {
    Iserve() {
        return `Serving cutting Chai`;
    }
}
function serve(chai) {
    if (chai instanceof KulhadChai) {
        return chai.serve();
    }
}
function isChai0rder(obj) {
    return (typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number");
}
function serveOrder(item) {
    if (isChai0rder(item)) {
        return `Serving ${item.type} chai with ${item.sugar} suga`;
    }
    return `Serving custom chai: ${item}`;
}
function MakeChai(order) {
    switch (order.type) {
        case "masala":
            return `Masala chai`;
            break;
        case "elaichi":
            return `elaichi chai`;
            break;
        case "ginger":
            return `ginger chai`;
            break;
    }
}
function brew(order) {
    if ("spicelevel" in order) {
        //code
    }
}
function isStringArray(arr) {
    return Array.isArray(arr) && arr.every((item) => typeof item === "string");
}
//# sourceMappingURL=typeNarrowing.js.map