// first chapter
// task 1

// alert("Zubair\nWelcome to my Website")
// var userName = prompt("Enter YOUR nAME : ")
// var ProductName = prompt("Enter Product name : ")
// var qunatity = +prompt("Enter Poduct Quantity : ")
// var storeName = "SMIT STORE"
// var price = 1000
// var orderPrice = price*qunatity

// // Asad order 5 tshirt from your store
// document.write("<h1>"+userName+" order "+qunatity+" "+ProductName+" from your "+storeName+"</h1>")
// document.write("<h3>Order Price : " +orderPrice+"</h3>")

// prompt=>popup,user input,=>function =>
// prompt("message","default value")

// var userInput = prompt("Enter Entry Test Result","Fail")
// document.write("Your Enter Test result : "+userInput)

// userInput=>sum => 0
// condition Statements
// yes or no

// if
// if else
// if else if else

// var userInput = prompt("Enter Entry Test Result")
// if(userInput=="pass" || userInput=="fail" ){
//     document.write("Your Enter Test result : "+userInput)
// }
// else if(userInput!=""){
//     document.write("only pass ya fail ho sakta ho smit ma ")
// }
// else{
//     document.write("Bhai kch data enter to kr")
// }

// ==   => equal only value
// === => equal value or type
// !=>  NOT equal = > value
// !== =>
// 5==5=> TRUE
// 5=="5" =>TRUE
// 5==="5" => FLASE

// 5!="5"  =>false
// 5^3=>125
// 5**3

// var userInput1 =+prompt("Enter User Input")
// var userInput2 =+prompt("Enter User Input")
// var operator = prompt("Enter Operator")
// if(operator==="+"){
//     var res = userInput1+userInput2
//     document.write("<h1>Sum of "+userInput1+" & "+ userInput2 + ": "+ res+"</h1>")
// }
// else if(operator==="-"){
//     var res = userInput1-userInput2
//     document.write("<h1>Sub of "+userInput1+" & "+ userInput2 + ": "+ res+"</h1>")
// }
// else if(operator==="*"){
//     var res = userInput1*userInput2
//     document.write("<h1>Multi of "+userInput1+" & "+ userInput2 + ": "+ res+"</h1>")
// }
// else if(operator==="/"){
//     var res = userInput1/userInput2
//     document.write("<h1>Multi of "+userInput1+" & "+ userInput2 + ": "+ res+"</h1>")
// }
// else if(operator==="**"){ //
//     var res = userInput1**userInput2
//     document.write("<h1>Multi of "+userInput1+" & "+ userInput2 + ": "+ res+"</h1>")
// }
// else{
//     document.write("enter correct operator")
// }

// var age = prompt("Enter Value")
//  if(age>18){
//     document.write("<h1>Only focus on your goals</h1>")
// }
// else if(age==18){
//     document.write("<h1>you able to access this website</h1>")
// }
// else if(age>10){
//     document.write("<h1>Bhai abhi to roa sakta hn</h1>")
// }
// else if(age!=0){
//     document.write("<h1>Not able to access Website</h1>")
// }
// else{
//     document.write("Bhai kch nhi ho sakta")
// }

//username,password
// empty
//username =>admin password =>admin => 123456 login
//user=>user@gmail.com password =>123456  =>user login
//invalid user

// var username = prompt("Enter UserName")
// var password = prompt("Enter Password")

// if(!username || !password){
//     alert("all fields Required")
// }
// else if(username=="admin" && password=="admin"){
//     document.write("Admin Login")
// }
// else if(username=="user@gmail.com" && password=="123456"){
//     document.write("User login")
// }
// else{
//     document.write("Invalid Email &  password")
// }

// var totalAmount = +prompt("Enter Total Number");
// var memberShipStatus = prompt("Enter yes/No ");

// if (!totalAmount) {
//   document.write("Bhai data enter kar ");
// } else {
//   var memberShipStatus = confirm("Click Ok if MemeberShip Or cancel for not ");

//   if (memberShipStatus == true) {
//     var memberShipCard = +prompt(
//       "Enter Card No \n1) Gold \n2)Silver\n3)Platinum",
//     );
//     if (memberShipCard == 1) {
//       var discountAmount = totalAmount * 0.3;
//       var leftAmount = totalAmount - discountAmount;
//       document.write("You pay only that Amount : " + leftAmount);
//     } else if (memberShipCard == 2) {
//       var discountAmount = totalAmount * 0.2;
//       var leftAmount = totalAmount - discountAmount;
//       document.write("You pay only that Amount : " + leftAmount);
//     } else if (memberShipCard == 3) {
//       var discountAmount = totalAmount * 0.5;
//       var leftAmount = totalAmount - discountAmount;
//       document.write("You pay only that Amount : " + leftAmount);
//     } else {
//       document.write(
//         "Bhai first check memebership card no or abhi ap pay karoo total amount :" +
//           totalAmount,
//       );
//     }
//   } else {
//     document.write("Your Total Price is : " + totalAmount);
//   }
// }

// total bill get input from user
// add tip
// if=>tip,5%,10%,15%
// tip amount =>
// cash => card
// cash => 10% discount : 10000
// card => 2% to total service charge