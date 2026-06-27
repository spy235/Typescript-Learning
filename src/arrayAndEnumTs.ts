const chaiFlavours: string[] = ["Masala", "Adrak"];
const chaiPrice: number[] = [10, 20];

const rating: Array<number> = [4.5, 5.0];

type Chai = {
  name: string;
  price: number;
};

const menu: Chai[] = [
  { name: "Masala", price: 15 },
  { name: "Adrak", price: 25 },
];

const cities: readonly string[] = ["Delhi", "Jaipur"]
// cities.push("Pune")

const table: number [] [] = [
[1, 2, 3],
[4, 5,6]
]

let chaiTuple = ["Masala", 20]
// chaiTuple = [20, "Masala"]

let userInfo: [string, number, boolean?]
userInfo = ["hitesh", 100]
userInfo = ["hitesh", 100, true]

const location: readonly [number, number] = [28.66, 32.22]

const chaiItems: [name: string, price:number] = ["Masala",
25]

enum CupSize{
    SMALL,
    MEDIUM,
    LARGE
}

const size = CupSize.LARGE

enum Status{
    PENDING = 100,
    SERVED, // auto 101
    CANCELLED //auto 102
}

enum ChaiType {
    MASALA = "masala",
    GINGER = "ginger",
}

function makeChai(type:ChaiType){
    console.log(`making ${type}`)
}

makeChai(ChaiType.GINGER)

enum RandomEnum{
    ID = 1,
    NAME = "chai",
     
}

let t:[string,number] = ["chai",10]
t.push("extra") 