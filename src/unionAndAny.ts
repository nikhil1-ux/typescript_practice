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

/* class Chai{
   public flavour: string = "Masala";
   private secretIngredient: string = "Cardamon";

   reveal(){
    return this.secretIngredient;
   }

}
class Shop{
   protected shopName: string = "Chai Corner";

}

class Branch extends Shop{
     getName(){

      return this.shopName;

   }
 }




new Branch().getName

class Cup{
  readonly capacity: number = 250;

  constructor(capacity: number){
    this.capacity = capacity;
  }
}

class ModernChai{

  private _sugar: number = 2 ;

  get sugar(){
    return this._sugar
  }

  set sugar(value: number){

    if(value>5){ throw new Error ("sugar is high")}

    this._sugar = value;
  }
}

const c = new ModernChai;

class EkChai {
  static shopName = "Chaicode caffe";

  constructor(public flvaour: string){}
}

console.log(EkChai.shopName)


abstract class Drink{

    abstract  make(): void;

}

 class MyChai extends Drink{
   make(){
    console.log("brewing chai");
   }
 }


    class Heater{
  heat(){}
 }

  class ChaiMaker{
    constructor(private heater: Heater){
  
    }

   make(){
        this.heater.heat;

      }
    
    }
   */
 /* 
    interface Chai{
      flavour: string;
      price: number;
      isHot?: boolean;
      
    }

   const masala: Chai ={

    flavour: "masala",
    price: 25,
   } 

   interface Shop{
     readonly id: number;
     name: string;
   }

   const s: Shop = {
    id: 9044936717,
    name:"Nikhil"
   }

   interface DiscountCalculator{

    (price: number): number;

   }

   const apply50: DiscountCalculator = (price)=>price*5

   apply50(5)

   interface TeaMachine{
     start(): void;
     stop(): void;
   }

   const machine: TeaMachine = {
     start(){
      console.log("hello machine started");
     },
     stop(){
      console.log("the machine got stopped");
     }
   }

  interface ChaiRating{
    [flavour: string]: number
  }

  const ratings: ChaiRating = {
    "masala": 5,

  }

  interface User{
    username: string;
  }
  interface User{
    age: number;
  }

  const u: User = {
    username: "Nikhil",
    age: 5,
  }

  interface A {
    a: string;
  }
  interface B{
    b: string;
  }
  interface C extends A, B{

  } */

/*   function wrapInArray<T>(items: T): T[]{
   
    return [items];
  }

  wrapInArray("hello")
  wrapInArray({name: "nikhil"})

  function pair<A, B>(a: A,b: B): [A, B]{
          return [a,b]
  }

  pair("hello",1);

  interface Box<T>{
    content: T;
  }

  const numberBox: Box<number> = {
    content: 5,
  }

  interface ApiPromise<T>{
    status: number;
    data: T;
  }

  const res: ApiPromise<{flavour: string}> ={
    status: 5,
    data: {flavour: masala}
   
  }
  
 */