let score = "33abc"

console.log(typeof(score));
console.log(typeof score);

let valueInNumber = Number(score)
console.log(typeof (valueInNumber));
console.log(valueInNumber)   // NaN => Not a Number

console.log("--------check null-------")
let abc = null
console.log(typeof abc);         //object

let nullinNumber = Number(abc)
console.log(typeof(nullinNumber))   //number
console.log(nullinNumber)           // 0

console.log("--------check undefined------")
let ad = undefined
console.log(typeof ad)   //undefined

let undefinedinNumber = Number(ad)
console.log(typeof undefinedinNumber);  //number
console.log(undefinedinNumber)   //NaN

let isloggedIn = 1
let booleanIsLoggedIn = Boolean(isloggedIn)
console.log(booleanIsLoggedIn)   //true

// 1 => true; 0 => false
// "" => false
// "Aarti" => true

let someNumber = 15
let stringNumber = String(someNumber)
console.log(stringNumber)
console.log(typeof stringNumber)

let x = 3
const y = x++
console.log(x , y);

let a = 4
const b = ++a
console.log(a, b);
