// console.log("hello world")
// var a=10
// let b=20
// let c=a+b
// console.log(c)

// let star="*"
// for(let i=0;i<5;i++){
//     console.log(star.repeat(i+1))
// }

// console.log("start")
//    setTimeout(()=>{
//       console.log("hello mister")
//    },1000)
//    console.log("end")

//var is a container to hold a value(const,let,var)
/*var name="john";
let age="22";
const email="dharshinisatha@gmail.com"
console.log(name,age,email)*/

/*
// camel case first letter will be small and next words will start with uppercase
 let firstName="john";
//pascal case start and end with uppercase
let LastName="doe";
//snake case (or)under score  words will be connected with underscore
let middle_name="smith";
*/

/*var city="mumbai";//global scope and declaration and initalization
var city="chennai";//re-declartion
city="coimbatore";//re-initalization
setTimeout(()=>{
   city="bangalore";
   console.log(city)
},2000)
var city;// hosting and declaration
console .log(city);

//let and const
let contry="india";//global scope and declartion and initalization
//let contry="usa" //re-declartion not allowed
contry="china"//re-initalization allowed
console.log(contry)

const pi=3.14;//global scope and declartion and initalization
//const pi=3.15;//re-declartion not allowed
//pi=3.16;//re-initalization not allowed
console.log(pi)//const must be initialized during declaration
*/

//printing statements
console.log("hellow world")//used to print in the console
console.error("this is an error")//used to print error message
console.log(typeof "john",typeof 22,typeof true)//to know the data type of the variable
console.warn("this is a waring message")//used to print waring messagee 
//console.info("this is an information message")//used to print information message 
console.clear()//used to clear the console
//confirm("are you sure you want to delete this file?")//used to get confirmation from the user
//alert("this is an alert message")//used to print alert messaGE
console.log("hello "+ "world")//string concatenation
//prompt("enter your name:")
//arithmetic operators
console.log(10+20)//30
console.log(10+"20")//1020
console.log(10- "5")//5
console.log(10*"2")//20
console.log(10/"2")//5
console.log(10%"3")//1
console.log("5"-"2")//3
console.log("5"* "2")//10
console.log("5"/"2")//2.5
console.log("5"% "2")//1
console.log("hello"-"2")//NaN
console.log(NaN===NaN)//false
console.log(Number.isNaN(NaN))//true
console.log(Number.isNaN("hello"-"2"))//true
console.log(Number.isNaN("5"-"2"))//false
console.log(0.1+0.2===0.3)//false
console.log((0.1+0.2).toFixed(1))//0.3
console.log(Number((0.1+0.2).toFixed(1))===0.322)//fasle
console.log(Number((0.1+0.2).toFixed(1))===0.3)//true
console.log(parseInt("1000=jsadjpx"))//1000
console.log(parseFloat("10.5djsg"))//10.5
console.log(Number("10.5HHN"))//NaN
console.log(Math.sqrt(16))//4
console.log(Math.pow(2,3))//8
console.log(Math.min(10,5,15,2))//2
console.log(Math.max(10,50,25,79))//79
console.log(Math.random())//random number between 0 and 1
console.log(Math.floor(Math.random()*10)+1)//random number between 1 and 10 
console.log(Math.ceil(4.1))//5
console.log(Math.round(4.5))//5
console.log(Math.round(4.4))//4
console.log(Math.abs(-100))//100
console.log(Math.abs(100))//100
console.log(Math.sin(2))//0.9092974268256817
console.log(Math.cos(2))//-0.4161468365471424
console.log(Math.temp=190)//-73.33333333333333
console.log(Math.log(10))//2.302585092994046
console.log(Math.exp(1))//2.718281828459045
console.log(Math.log10(1000))//3
console.log(Math.cbrt(27))//3
console.log(Math.hypot(3,4))//5
console.log(Math.trunc(4.9))//4
console.log(Math.trunc(-4.9))//-4
console.log(Math.fround(5.5))//5.5
console.log(Math.clz32(1))//31
console.log(Math.imul(2,5))//10
console.log(Math.sign(1))//
console.log(Math.sign(-5))//
console.log(Math.sign(0))//0
console.log(Math.sign(-0))//-0
console.log(Math.sign(NaN))//NaN
console.log(Math.log2(8))//3
console.log(Math.log1p(1))//0.6931471805599453
console.log(Math.expm1(1))//1.718281828459045

//comparison operators
console.log(10==10)//true
console.log(10=="10")//true
console.log(10===10)//true
console.log(10==="10")//false
console.log(10!=5)//true
console.log(10!="10")//false



