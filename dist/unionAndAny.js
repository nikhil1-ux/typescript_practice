/* /* type Tea = {
  name: string;
  price: number;
  ingredients: string[];
  isHot: boolean;
}

let adrakwaliChai: Tea = {
  name: "adrakwaliChai",
  price: 25,
  ingredients: ["ginger","sugar"],
  isHot: true,

}
type Cup = {size: string};

let smallCup: Cup = {
size: "500ml",

}
let bigCup = {
  size: "200ml",
  material: "steel" ,
}
smallCup = bigCup;

type User = {
  username: string;
  password: string
}

const u: User = {
  username: "nikhil",
  password: "123456",
}

type Item = {
  name: string;
  quantity: number;
}
type Address = {
  street: string;
  pin: number;
}
type Order = {
  id: string;
  items: Item[];
  address: Address;

} */
/*
  type Tea = {
    name: string;
    price: number;
    isHot: boolean;
  
  }

  const updatesChai = (updates: Partial<Tea>)=>
    {
    console.log("updated value: ", updates)
  }
 
  updatesChai({name: "masala tea"})

 type ChaiOrder = {
  name?: string;
  quantity?: number;

 }

 const placeOrder = (order: Required<ChaiOrder>) => {

  console.log("order placed : ", order);

 }

 placeOrder({
  name: "hello",
  quantity: 5,

 })

 function makeChai(type: string, cups: number){

  console.log(`making ${cups} cups of ${type}`)
 }

 makeChai("masala chai",5);

 function getChaiOrder(): number {
  return 25;
 }

 function makeOrder(order: string){

  if(!order) return null;

  return order;
 }

 function logChai(): void {
 console.log("chai is ready")
 }

 function orderChai(type: string = "masala"){

 }

 function createChai(order: {
  type: string;
  sugar: number;
  size: "small" | "large"
 }): number {
  return 5;
 }

 const chaiFlavour: string[] = ["Masala", "Adrak"];
 const chaiPirce:number[] = [1,2
 ]

 const rating: Array<number> = []

 type Chai = {
  name: string;
  price: number;
 }

 const menu: Chai[] = [
  {name: "masala chai", price: 5},

 ]

 const cities: readonly string[] = ["lko"]

let userInfo: [string,number,boolean?];
userInfo = ["hey",5];

const ChaiItems: [name: string, price: number] = [
 "masala",
 5
]

enum CupSize{
  large,
  medium,
  small
}

const size = CupSize.large;

enum ChaiType {
 MASALA = "masala",
 GINGER = "ginger"
}

function Chai(type: ChaiType){
  console.log(`making ${type}`);
}

Chai(ChaiType.MASALA)

class AChai {
  flavour: string;
  price: number;

  constructor(
    flavour: string,
    price: number
  ){

    this.flavour = flavour;
    this.price = price;
  }
}
const MasalaChai = new AChai("maslaChai",25);



 */
class Chai {
    flavour = "Masala";
    secretIngredient = "Cardamon";
    reveal() {
        return this.secretIngredient;
    }
}
class Shop {
    shopName = "Chai Corner";
}
class Branch extends Shop {
    getName() {
        return this.shopName;
    }
}
new Branch().getName;
class Cup {
    capacity = 250;
    constructor(capacity) {
        this.capacity = capacity;
    }
}
class ModernChai {
    _sugar = 2;
    get sugar() {
        return this._sugar;
    }
    set sugar(value) {
        if (value > 5) {
            throw new Error("sugar is high");
        }
        this._sugar = value;
    }
}
const c = new ModernChai;
class EkChai {
    flvaour;
    static shopName = "Chaicode caffe";
    constructor(flvaour) {
        this.flvaour = flvaour;
    }
}
console.log(EkChai.shopName);
class Drink {
}
class MyChai extends Drink {
    make() {
        console.log("brewing chai");
    }
}
class Heater {
    heat() { }
}
class ChaiMaker {
    heater;
    constructor(heater) {
        this.heater = heater;
    }
    make() {
        this.heater.heat;
    }
}
export {};
//# sourceMappingURL=unionAndAny.js.map