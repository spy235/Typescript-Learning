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

let tea: {
  name: string;
  price: number;
  isHot: boolean;
};

tea = {
  name: "gignger",
  price: 25,
  isHot: true,
};

type Tea = {
  name: string;
  price: number;
  ingridents: string[];
};

const adrakChai: Tea = {
  name: "adrakchai",
  price: 12,
  ingridents: ["ginger", "tea leaves"],
};

type Cup = { size: string };
let smallCup: Cup = { size: "200ml" };
let bigCup = { size: "500ml", material: "steel" };
smallCup = bigCup;

type Brew = { brewTime: number };
const coffe = { brewTime: 5, beans: "arabic" };
const chaiBrew: Brew = coffe;

type User = {
  username: string;
  password: string;
};

const u: User = {
  username: "chai",
  password: "123",
};

type Item = { name: string; quantity: number };
type Address = { street: string; pin: number };

type Order = {
  id: TimeRanges;
  items: Item[];
  address: Address;
};

type Chai = {
  name: string;
  price: number;
  isHot: boolean;
};

const updaeChai = (updates: Partial<Chai>) => {
  console.log("Updating cahi with", updates);
};

updaeChai({ price: 25 });
updaeChai({ isHot: false });
updaeChai({});

type ChaiOrder = {
    name?:string,
    quantity?:number
}

const placeOrder = (order:Required<ChaiOrder>) =>{
    console.log(order)
}
placeOrder({name:"masala chai",quantity:2})

type Chais = {
    name:string,
    price:number,
    isHot:boolean,
    ingroidents:string[]
}

type BasicChaiInfo = Pick<Chais,"name"|"price">

const chaiInfo:BasicChaiInfo = {
    name:"lemonTea",
    price:12
}