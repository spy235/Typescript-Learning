"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let response = "42";
let numericLength = response.length;
let bookString = `{"name":"who moved my cheese"}`;
let bookObject = JSON.parse(bookString);
console.log(bookObject);
const inputHtmlElement = document.getElementById("username");
let value;
value = "chai";
value = [1, 2, 3, 4];
value = 2.5;
value.toUpperCasue();
let newValue;
newValue = "chai";
newValue = [1, 2, 3, 4];
newValue = 2.5;
if (typeof newValue === "string") {
    newValue.toUpperCase();
}
try {
}
catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
    console.log(error.message);
}
function redirectBasedOnRRole(role) {
    if (role === "admin") {
        console.log("redirecting to admin dashboard");
    }
    if (role === "user") {
        console.log("redirecting to user dashboard");
    }
    role; // role:never if all types used
}
function redirectBasedOnRRole1(role) {
    if (role === "admin") {
        console.log("redirecting to admin dashboard");
    }
    if (role === "user") {
        console.log("redirecting to user dashboard");
    }
    role; // role:"super admin" auto suggested
}
function neverReturn() {
    while (true) { }
}
//# sourceMappingURL=moreTypes.js.map