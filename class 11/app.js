var arr = [1,2,3,4,5];
var sum = 0;
for(var i=0; i<arr.length; i++){
    sum = sum + arr[i];
}

var avg = sum/arr.length;
document.write("Sum is : "+sum);
document.write("</br>Average is : "+avg);


let email = "Hannan Ahmed";
let password = "12345";

let useeroption = prompt("tall me user login & admin login");
if(useeroption == "admin"){
let userEmail = prompt("Enter Your Email");
let userPassword = prompt("Enter Your Password");
if(userEmail == email && userPassword == password){
    document.write("<h1 style='background: linear-gradient(90deg, #ff0000, #00ff00, #0000ff);text-align: center;'>Welcome to our website</h1>");
}
else if(userEmail == email && userPassword != password){
    document.write("<h1 style='background: linear-gradient(90deg, #ff0000, #00ff00, #0000ff);text-align: center;'>Password is incorrect</h1>");
}
else if(userEmail != email && userPassword == password){
    document.write("<h1 style='background: linear-gradient(90deg, #ff0000, #00ff00, #0000ff);text-align: center;'>Email is incorrect</h1>");
}
else{
    document.write("<h1 style='background: linear-gradient(90deg, #ff0000, #00ff00, #0000ff);text-align: center;'>Email and Password is incorrect</h1>");
}
}
else if(useeroption == "user"){
    let userEmail = prompt("Enter Your Email");
    let userPassword = prompt("Enter Your Password");
    if(userEmail == email && userPassword == password){
        document.write("<h1 style='background: linear-gradient(90deg, #ff0000, #00ff00, #0000ff);text-align: center;'>Welcome to our website</h1>");
    }
    else if(userEmail == email && userPassword != password){
        document.write("<h1 style='background: linear-gradient(90deg, #ff0000, #00ff00, #0000ff);text-align: center;'>Password is incorrect</h1>");
    }
    else if(userEmail != email && userPassword == password){
        document.write("<h1 style='background: linear-gradient(90deg, #ff0000, #00ff00, #0000ff);text-align: center;'>Email is incorrect</h1>");
    }
    else{
        document.write("<h1 style='background: linear-gradient(90deg, #ff0000, #00ff00, #0000ff);text-align: center;'>Email and Password is incorrect</h1>");
    }
}
else{
    document.write("<h1 style='background: linear-gradient(90deg, #ff0000, #00ff00, #0000ff);text-align: center;'>Enter correct data</h1>");
}

var totalAmount = +prompt("Enter Your Amount");
var membershipstatus = confirm("Click ok if membership or cancel for not");
console.log(membershipstatus);

if(!totalAmount){
    document.writeln("<h1 style=' background: linear-gradient(180deg, #ff0000, #00ff00, #0000ff); text-align: center;  font-size:50px;'>Please enter your amount.</h1>");
}

else if(totalAmount >= 5000){
    if(membershipstatus == true){
    var discount = totalAmount * 0.2;
    var finalAmount = totalAmount - discount;
    document.writeln("<h1 style='color: green; text-align: center;'>Your pay amount is: " + finalAmount + "</h1>");
    }
}
else if(totalAmount >= 2000){
    if(membershipstatus == true){
    var discount = totalAmount * 0.1;
    var finalAmount = totalAmount - discount;
    document.writeln("<h1 style='color: green; text-align: center;'>Your pay amount is: " + finalAmount + "</h1>");
    }
}
else{
    document.writeln("<h1 style='color: red; text-align: center;'>Your final amount is: " + totalAmount + "</h1>");
}