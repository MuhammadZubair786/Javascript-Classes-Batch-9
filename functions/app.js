// function TotalEmployee(){
//     var totalEmp = +prompt("Enter no of total employee")
//     for(var i=0;i<totalEmp;i++){
//         UserInputfunc()
//     }
// }

// function calculateSalary(emprate, totalh) {
//   return emprate * totalh;
// }

// function UserInputfunc() {
//   var userInput = prompt("Enter Employee Name");
//   var employeeRate = +prompt("Hourly rate of " + userInput + " :");
//   var totalHours = +prompt("enter total hour work : ");
//   var salary = calculateSalary(employeeRate, totalHours);
//   ShowAlldata(userInput, employeeRate, totalHours, salary);
// }

// function ShowAlldata(name, rate, totalhours, sal) {
//   document.write(`<h1>employee Name : ${name}</h1>
//     <h1>employee Hourly Rate : ${rate}</h1>
//     <h1>total hours work : ${totalhours}</h1>
//     <h1>salaRY : ${sal}</h1>`);
// }

var OrderNo = 0;
function CheckItem(item) {
  if (item.toString().toLowerCase() == "cake") {
    return 200;
  } else if (item.toString().toLowerCase() == "burger") {
    return 350;
  } else if (item.toString().toLowerCase() == "cold drink") {
    return 150;
  }
  return 0;
}

function CheckRate(itemprice, quantity) {
  return itemprice * quantity;
}

function CustomerDetails() {
  var name = prompt("Enter Your Name");
  OrderNo = OrderNo + 1;

  var orderItems = [];
  var orderQuantity = [];

  var orderItem = +prompt("Enter no of  Order Item : ");
  var orderPrice = 0;
  for (var i = 0; i < orderItem; i++) {

    
    var item = prompt("Enter Item Name");
    
    var itemPrice = CheckItem(item); //check item present if present return price item
    
    if (itemPrice == 0) { //
      alert("Item not avaiable");
    } else {
      var itemQuantity = prompt("enter quantity"); //qunatity 

      var rate = CheckRate(itemPrice, itemQuantity); //function price 
    
      orderPrice = orderPrice + rate; //price
      alert(orderPrice);

      orderItems.push(item); //item
      orderQuantity.push(itemQuantity);//quantity
          }
  }
  CalculateBill(OrderNo, name, orderPrice, orderItems, orderQuantity);
}

function CalculateBill(
  orderNo,
  customerName,
  price,
  orderItems,
  orderQuantity,
) {
  document.getElementById("test").innerHTML =
    `<h1>customer Name : ${customerName}</h1>
        <h1>order No : ${orderNo} </h1>
       <h1> total bill : ${price} </h1>  
       `;
  for (var i = 0; i < orderItems.length; i++) {
    document.getElementById("test").innerHTML +=`
    <H1>Order Item nAME : ${orderItems[i]}</h1>
    <H1>Order qauantity : ${orderQuantity[i]}</h1>
  
    `
  }
   document.getElementById("test").innerHTML +='<hr/>'
}

function CreateOrder() {
  CustomerDetails();
}
