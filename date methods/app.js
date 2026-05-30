// var date =new Date() //current
// var userInput = new Date(prompt("enter your birth date(yyyy-mm-dd)")) //userinput
// var differenece = date-userInput
// console.log(differenece)
// var days = Math.floor(differenece/(1000*60*60*24))
// var month = Math.floor(differenece/(1000*60*60*24*30))
// var year = Math.floor(differenece/(1000*60*60*24*30*12))
// document.write("Date of birth :" +userInput+"<br/>")
// document.write("Days :" +days+"<br/>")
// document.write("month :" +month+"<br/>")
// document.write("year :" +year+"<br/>")

// var date = new Date(prompt("Enter User date of birth"));
// var systemDate = new Date();
// var age = systemDate.getFullYear() - date.getFullYear();
// var month = systemDate.getMonth() - date.getMonth();
// if (month < 0 || (month === 0 && systemDate.getDate() - date.getDate())) {
//   age--;
// }
// document.write(
//   "your age is : " +
//     age +
//     " Month " +
//     month +
//     " days left : " +
//     (systemDate.getDate() - date.getDate()),
// );
// document.write(date.getTime())


// var newDate = new Date()
// console.log(newDate)
// // newDate.setFullYear(2016)
// console.log(newDate)


// function  : reuse code 
// loop : repeat
// function : block of code :

// es5

// method,class,property,function
// type of function
// 1) predefined user : user call :alert
// 2)  user defined : user define,user call :
// function functionname(){

// }

// function userCall(){
//     console.log("test call")
// }

// userCall()
// userCall()
// userCall()


// es6 =>arrow function
// call when user want
// const functname =()=>{

// }

function CalculateSum(){
    var a = +prompt("Enter First Number")
    var b = +prompt("Enter First Number")
    var sum = a+b
    document.write(`Sum of ${a} & ${b}  = ${sum} `)
}

