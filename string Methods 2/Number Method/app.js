// var a = 67.90
// console.log(Math.round(a)) //44 (5 or greater then 5) 68
// console.log(Math.ceil(a)) //44( 1 or ) 68
// console.log(Math.floor(a)) //67

// var a = -67.00090
// console.log(Math.round(a)) //44 (5 or greater then 5) -68
// console.log(Math.ceil(a)) //44( 1 or ) -67
// console.log(Math.floor(a)) //67  -68

// var a =Math.random()   //0 to 1
// var genNumber =Math.floor((Math.random() * 10)+1);  
// var chance = 3;
// for (var i = 0; i < 3; i++) {
//   var userInput = +prompt("Enter Number Between 1 to 10" + "\n" + genNumber);
//   if (genNumber == userInput) {
//     alert("Good You win" + " Chance Left : " + (chance - 1));
//     break;
//   } else {
//     chance--;

//     if (i == 3) {
//       alert("You loss Match");
//     } else {
//       alert("Try Again");
//     }
//   }
// }

// property
// var numb = 27
// console.log(Math.cbrt(numb))  8
// 2^5=>32
// console.log(Math.pow(3,4))

// 2 input 
// userinput => number power
// power kitna time 

// linke list(node)

// let date = new Date();
// date.toDateString().slice(0, 3);

//  document.write(`day :${date.toString().slice(0, 3)} <br>`);

// document.write(`month : ${date.toString().slice(4, 7)} <br>`);

// document.write(`date : ${date.toString().slice(8, 10)}`);
//new constrictor memory space create object

// var date = new Date()
// console.log(date.toLocaleTimeString())
// console.log(date.getHours()+":"+date.getMinutes()+":"+
// date.getSeconds()+":"+date.getMilliseconds())

var dateInput = prompt("enter your date of birth")
var monthInput = prompt("enter your month of birth")
var yearInput = prompt("enter your year of birth")
var date = new Date(dateInput +" " + monthInput +" "+yearInput)
console.log(date.toString().slice(0,3))


// date
// month
// year

