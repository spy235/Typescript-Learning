interface Chai {
  flavor: string;
  price: number;
  milk?: boolean;
}

const masala: Chai = {
  flavor: "masala",
  price: 30,
};

interface Shop {
  readonly id: number;
  name: string;
}
const s: Shop = { id: 1, name: "chaicode caffe" };
// s.id =2

interface DiscountCalucator {
  (price: number): number;
}

const apply50 = (p: number) => p * 0.5;

interface TeaMachine {
  start(price: number): number;
}

interface TeaMachines {
  start(): void;
  stop(): void;
}

const machine: TeaMachines = {
  start() {
    console.log("Start..");
  },
  stop(){
    console.log("Stop..")
  }
};

interface Chairatings{
    [flavor:string]:number
}

const rating:Chairatings = {
    ginger:1,
    //chai:"4.5" //Type 'string' is not assignable to type 'number'.ts(2322)

}

interface User {
name: string
}

interface User {
age : number
}
const u: User = {
name: "HItesh",
age: 42
}

interface A{
    a:string
}

interface B{
    b:string
}

interface c extends A,B{

}

