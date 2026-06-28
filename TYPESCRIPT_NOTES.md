# TypeScript Notes from the src Folder

These notes summarize the main TypeScript concepts demonstrated in the files inside the src folder.

## 1. TypeScript Basics

TypeScript adds static types to JavaScript. It helps catch errors early and makes code easier to understand.

### Type inference
TypeScript can often detect the type automatically.

```ts
let drink = "chai";
let cups = Math.random() > 0.5 ? 10 : 5;
```

### Type annotation
You can explicitly write the type.

```ts
let chaiFlavour: string = "masala chai";
let chaiOrder: boolean;
let numberOfChai: number;
```

---

## 2. Primitive Types, Literals, and Unions

### Primitive types
```ts
let name: string = "Hitesh";
let price: number = 20;
let isHot: boolean = true;
```

### Literal types
Literal types restrict values to specific strings or numbers.

```ts
let apiStatus: "pending" | "success" | "error" = "pending";
```

### Union types
A union allows a value to be one of several types.

```ts
let orderId: number | string = "1M";
```

---

## 3. Arrays, Tuples, and Readonly Arrays

### Arrays
```ts
const chaiFlavours: string[] = ["Masala", "Adrak"];
const prices: number[] = [10, 20, 30];
```

### Generic array syntax
```ts
const rating: Array<number> = [4.5, 5.0];
```

### Tuple
A tuple is an array with a fixed structure.

```ts
let chaiTuple: [string, number] = ["Masala", 20];
```

### Readonly arrays and tuples
```ts
const cities: readonly string[] = ["Delhi", "Jaipur"];
const location: readonly [number, number] = [28.66, 32.22];
```

---

## 4. Enums

Enums give meaningful names to a group of values.

```ts
enum CupSize {
  SMALL,
  MEDIUM,
  LARGE,
}

const size = CupSize.LARGE;
```

String-based enums are also possible.

```ts
enum ChaiType {
  MASALA = "masala",
  GINGER = "ginger",
}
```

---

## 5. Functions in TypeScript

### Basic function typing
```ts
function makeChai(type: string, cups: number): void {
  console.log(`Making ${cups} cups of ${type}`);
}
```

### Return types
```ts
function getChaiPrice(): number {
  return 25;
}
```

### Optional parameters and default values
```ts
function orderChai(type: string = "Masala") {
  console.log(type);
}
```

### Function returning null safely
```ts
function makeOrder(order: string): string | null {
  if (!order) return null;
  return order;
}
```

---

## 6. Interfaces and Type Aliases

### Interface
Interfaces describe the shape of an object.

```ts
interface ChaiOrder {
  type: string;
  sugar: number;
  strong: boolean;
}

function makeChai(order: ChaiOrder) {}
```

### Type alias
Type aliases can also define object shapes.

```ts
type Tea = {
  name: string;
  price: number;
  ingredients: string[];
};
```

### Intersection types
```ts
type BaseChai = { teaLeaves: number };
type Extra = { masala: number };
type MasalaChai = BaseChai & Extra;
```

---

## 7. Objects and Utility Types

Objects can be typed directly or through aliases.

```ts
type Chai = {
  name: string;
  price: number;
  isHot: boolean;
};
```

### Optional properties
```ts
type User = {
  username: string;
  bio?: string;
};
```

### Readonly properties
```ts
type Config = {
  readonly appName: string;
  version: number;
};
```

### Utility types
```ts
type UpdatedChai = Partial<Chai>;
type RequiredOrder = Required<{ name?: string; quantity?: number }>;
type BasicInfo = Pick<Chai, "name" | "price">;
```

---

## 8. Type Narrowing

Type narrowing helps TypeScript understand which type is in use at runtime.

### Narrowing with typeof
```ts
function getChai(kind: string | number) {
  if (typeof kind === "string") {
    return `Making ${kind} chai`;
  }
  return `Chai order: ${kind}`;
}
```

### Narrowing with instanceof
```ts
class KulhadChai {
  serve() {
    return "Serving Kulhad Chai";
  }
}

class Cutting {
  serve() {
    return "Serving cutting chai";
  }
}

function serve(chai: KulhadChai | Cutting) {
  if (chai instanceof KulhadChai) {
    return chai.serve();
  }
}
```

### Custom type guard
```ts
type ChaiOrder = { type: string; sugar: number };

function isChaiOrder(obj: any): obj is ChaiOrder {
  return typeof obj === "object" && obj !== null && typeof obj.type === "string";
}
```

---

## 9. Generics

Generics let you write reusable code while keeping the type safe. Instead of hard-coding one type, you use a type parameter that can be replaced with a specific type later.

### Simple generic example
```ts
function wrapInArray<T>(item: T): T[] {
  return [item];
}
```

This function works for strings, numbers, objects, or any other type because the type parameter `T` is preserved.

### Why generics are useful
- reusable logic for different data types
- better type safety than `any`
- cleaner APIs for functions, classes, and interfaces

### Another common generic pattern
```ts
function identity<T>(value: T): T {
  return value;
}
```

---

## 10. any, unknown, and never

### any
Use sparingly because it disables type safety.

```ts
let response: any = "42";
```

### unknown
Safer than any because you must narrow it before using it.

```ts
let value: unknown = "chai";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

### never
Used for functions that never return normally.

```ts
function neverReturn(): never {
  while (true) {}
}
```

---

## 10. Object-Oriented Programming in TypeScript

TypeScript supports classes, inheritance, interfaces, and access modifiers.

### Class example
```ts
class TeaMachine {
  constructor(private name: string, private price: number) {}

  public brew(): string {
    return `${this.name} tea is ready`;
  }

  public getPrice(): number {
    return this.price;
  }
}

class MasalaTea extends TeaMachine {
  constructor(price: number) {
    super("Masala", price);
  }

  public brew(): string {
    return `${super.brew()} with spices`;
  }
}

const machine = new MasalaTea(20);
console.log(machine.brew());
console.log(machine.getPrice());
```

### Why OOP helps
- Encapsulation: keep data and behavior together.
- Inheritance: reuse logic from a parent class.
- Polymorphism: use a common interface or base class for different implementations.

---

## Quick Summary

TypeScript gives you:
- safer code through types
- better editor support
- easier refactoring
- stronger object modeling through interfaces and classes
- reusable solutions through generics
