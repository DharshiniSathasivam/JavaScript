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
// console.log("hellow world")//used to print in the console
// console.error("this is an error")//used to print error message
// console.log(typeof "john",typeof 22,typeof true)//to know the data type of the variable
// console.warn("this is a waring message")//used to print waring messagee 
// //console.info("this is an information message")//used to print information message 
// console.clear()//used to clear the console
// //confirm("are you sure you want to delete this file?")//used to get confirmation from the user
// //alert("this is an alert message")//used to print alert messaGE
// console.log("hello "+ "world")//string concatenation
// //prompt("enter your name:") 

// //arithmetic operators
// console.log(10+20)//30
// console.log(10+"20")//1020
// console.log(10- "5")//5
// console.log(10*"2")//20
// console.log(10/"2")//5
// console.log(10%"3")//1
// console.log("5"-"2")//3
// console.log("5"* "2")//10
// console.log("5"/"2")//2.5
// console.log("5"% "2")//1
// console.log("hello"-"2")//NaN
// console.log(NaN===NaN)//false
// console.log(Number.isNaN(NaN))//true
// console.log(Number.isNaN("hello"-"2"))//true
// console.log(Number.isNaN("5"-"2"))//false
// console.log(0.1+0.2===0.3)//false
// console.log((0.1+0.2).toFixed(1))//0.3
// console.log(Number((0.1+0.2).toFixed(1))===0.322)//fasle
// console.log(Number((0.1+0.2).toFixed(1))===0.3)//true
// console.log(parseInt("1000=jsadjpx"))//1000
// console.log(parseFloat("10.5djsg"))//10.5
// console.log(Number("10.5HHN"))//NaN
// console.log(Math.sqrt(16))//4
// console.log(Math.pow(2,3))//8
// console.log(Math.min(10,5,15,2))//2
// console.log(Math.max(10,50,25,79))//79
// console.log(Math.random())//random number between 0 and 1
// console.log(Math.floor(Math.random()*10)+1)//random number between 1 and 10 
// console.log(Math.ceil(4.1))//5
// console.log(Math.round(4.5))//5
// console.log(Math.round(4.4))//4
// console.log(Math.abs(-100))//100
// console.log(Math.abs(100))//100
// console.log(Math.sin(2))//0.9092974268256817
// console.log(Math.cos(2))//-0.4161468365471424
// console.log(Math.temp=190)//-73.33333333333333
// console.log(Math.log(10))//2.302585092994046
// console.log(Math.exp(1))//2.718281828459045
// console.log(Math.log10(1000))//3
// console.log(Math.cbrt(27))//3
// console.log(Math.hypot(3,4))//5
// console.log(Math.trunc(4.9))//4
// console.log(Math.trunc(-4.9))//-4
// console.log(Math.fround(5.5))//5.5
// console.log(Math.clz32(1))//31
// console.log(Math.imul(2,5))//10
// console.log(Math.sign(1))//
// console.log(Math.sign(-5))//
// console.log(Math.sign(0))//0
// console.log(Math.sign(-0))//-0
// console.log(Math.sign(NaN))//NaN
// console.log(Math.log2(8))//3
// console.log(Math.log1p(1))//0.6931471805599453
// console.log(Math.expm1(1))//1.718281828459045

// //comparison operators
// console.log(10==10)//true
// console.log(10=="10")//true
// console.log(10===10)//true
// console.log(10==="10")//false
// console.log(10!=5)//true
// console.log(10!="10")//false

// let name=prompt("enter your name:")
// document.write("hello " +name)

//Data types - 2 types
//primitive data types -number,string,boolean,undefined,null,symbol,bigint

// var num=100;
// let str="hello world";
// let bool=true;
// let undef=undefined;
// let nullVar =null;
// let sym=Symbol("id");
// let bigInt=9007199254741991n;


// //non-primittive data types -object,arrys,funtions
// let vehiicle={
//    brand:"hyundai",
//    model:"i20",
//    year:2020,
//    color:"red",
// }
// console.log(vehiicle)
// console.log(vehiicle.brand)

// //arrays
// let arr=[1,2,3,4,5];
// console.log(arr[4])
// let NameSoicalmedia=["instagram @john","facebook:john.doe","twitter:@johndoe","linkedin:john-doe","whatsapp:+1234567890"]
// console.log(NameSoicalmedia.length)
// console.log(NameSoicalmedia.length-2)
// console.log(NameSoicalmedia[NameSoicalmedia.length-1])

// //functions
// function greet(){
//    return "hello";
// }console.log(greet())

// function add(a,b){
//    return a+b;
// }
// console.log(add(10,20)) 
// console.log(add("hello", "world"))


// //logical operators
// console.log(true && true)//And operator
// console.log(true && false)//false
// console.log(false && true)//false
// console.log(false && false)//false
// let age=45;
// if(age>18 && age<60){
//    console.log("you are eligible to work")
// }
// else{
//    console.log("you are not eligible to work")
// }

// var idProof="passport";
// console.log(idProof=="passport" && idProof=="voterId" )//false

// // console.log(true || true)//Or operator
// // console.log(true || false)//true
// // console.log(false || true)//true
// var idProof="passport";
// console.log(idProof=="aadhar" || idProof=="voterId" )//false
// console.log(idProof=="passport" || idProof=="voterId" )//true


// // console.log(!true)//Not operator
// // console.log(!false)//true
// var idProof="passport";
// console.log(!(idProof=="aadhar"))//true
// console.log(!(idProof=="passport"))//false

// //concatenation operators 

// let str="hello"
// str+=" world"//str=str+" world"
// console.log(str)

// let message="welcome"
// message+=" to javascript programming"
// console.log(message)

// let msg="good morning"
// console.log(msg +" " +"have a nice day")

// // template literals or template strings
// let firstName="john"
// let lastName="doe"
// let Greetings=`hello ${firstName} ${lastName}`
// console.log(Greetings)

// let nam=`${firstName} ${lastName} good morning`
// console.log(nam)

//control flow statements
//if,else if,else
let marks=prompt("enter your marks:");
if(marks>=90){
   console.log("Grade A");
}
else if(marks>=75){
   console.log("Grade B");
}
else{
   console.log("Grade C");
}


//switch case
let day = Number(prompt("enter the day number (1-7):"));

switch (day) {
  case 1:
//     console.log("Sunday");
//     break;
//   case 2:
//     console.log("Monday");
//     break;
//   case 3:
//     console.log("Tuesday");
//     break;
//   case 4:
//     console.log("Wednesday");
//     break;
//   case 5:
//     console.log("Thursday");
//     break;
//   case 6:
//     console.log("Friday");
//     break;
//   case 7:
//     console.log("Saturday");
//     break;
//   default:
//     console.log("Invalid day number");
// }

// //Looping (Repetition Flow)
// //for loop
// let star="*";
// for(let i=0;i<5;i++){
//    console.log(star.repeat(i+1))
// }

// for(i=1;i<=10;i++){
//    console.log(`5 x ${i}= ${5*i}`)
// }
// for(i=1;i<=10;i++){
//    // if(i%2===0)
//    //    console.log(i)
//    if(i%2!==0)
//       console.log(i)
// }
//while loop
// let count=1;
// while(count<=5){
//    console.log("hello world")
//    count++;
// }

// let num=10;
// while(num>=1){
//    console.log(num);
//    num--;
// }
 
// let number=1234
// let sum=0;
// while(number>0){
//    let digit=number%10;//extract last digit
//    number=parseInt(number/10)
//    sum+=digit;
// }
// console.log("sum of digits:"+sum)

// //do while loop
// let n=1;
// do{
//    console.log("good moring")
//    n++;
// }while(n<=2);


let n2=0
do{
   for(i=1;i<=10;i++)
      console.log(`5 x ${i}= ${5*i}`)
}
  while(n2<1)
