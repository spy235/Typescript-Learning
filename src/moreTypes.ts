let response: any = "42";

let numericLength: number = (response as string).length;

type Book = {
  name: string;
};

let bookString = `{"name":"who moved my cheese"}`;
let bookObject = JSON.parse(bookString) as Book;

console.log(bookObject);

const inputHtmlElement = document.getElementById(
  "username",
) as HTMLInputElement;

let value: any;

value = "chai";
value = [1, 2, 3, 4];
value = 2.5;
value.toUpperCasue();

let newValue: unknown;
newValue = "chai";
newValue = [1, 2, 3, 4];
newValue = 2.5;

if (typeof newValue === "string") {
  newValue.toUpperCase();
}

try {
} catch (error: any) {
  if (error instanceof Error) {
    console.log(error.message);
  }
  console.log(error.message);
}

type Role = "admin" | "user";

function redirectBasedOnRRole(role: Role): void {
  if (role === "admin") {
    console.log("redirecting to admin dashboard");
  }
  if (role === "user") {
    console.log("redirecting to user dashboard");
  }
  role; // role:never if all types used
}
type Roles = "admin" | "user" | "superadmin";

function redirectBasedOnRRole1(role: Roles): void {
  if (role === "admin") {
    console.log("redirecting to admin dashboard");
  }
  if (role === "user") {
    console.log("redirecting to user dashboard");
  }
  role; // role:"super admin" auto suggested
}

function neverReturn(): never {
  while (true) {}
}
