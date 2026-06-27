
interface ChaiOrder{
  type: string;
  sugar: number;
  strong: boolean;
};

function makeChai(order: ChaiOrder) {}

function serveChai(order: ChaiOrder) {
  console.log(order);
}

interface TeaRecipe{
    water:number,
    milk:number
}

class MasalaRecipe implements TeaRecipe{
    water = 100
    milk = 10
}
interface Cupsize {
    size:"small" | "large"
}

class Chai implements Cupsize{
    size: "small" | "large" = "large"; 
}

// type Response ={ok:true}|{ok:false} 

type BaseChai = {tealeaves:number}
type Extra = {masala:number}
type MasalaChai = BaseChai & Extra

const cup:MasalaChai = {
    tealeaves:2,
    masala:1
}

//optional values
type User = {
    username:string,
    bio?:string
}
const u1:User = {username:"Hitesh"}
const u2:User = {username:"Hitesh",bio:"hitesh.ai"}

type Config = {
    readonly appName:string,
    version:number
}
const ctf:Config = {
    appName:"MaterJi",
    version:1
}
//Cannot assign to 'appName' because it is a read-only property.ts(2540)
//ctf.appName = "newHave";