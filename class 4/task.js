var input = +prompt("Enter Total Bill");
if (!input || input < 0) {
  document.write("Enter Valid Amount");
} else {
  var wantTip = confirm("Do you want to Add tip?");
  if (wantTip == true) {
    var tipPercentage = +prompt("Enter Tip percentage(5,10,15)");
    if (tipPercentage <= 0) {
      document.write("Invalid Tip percentage");
    } else {
      if (tipPercentage == 5 || tipPercentage == 10 || tipPercentage == 15) {
        var tipAmount = input * (tipPercentage / 100);
        var subTotal = input + tipAmount;
        var paymentMethod = prompt("Enter Payment Method \n 1)Card \n2Cash");
        if (paymentMethod == 1) {
          var serviceCharge = input * 0.02;
          var finalAmount = subTotal + serviceCharge;

          document.write("<h1>Total Bill : " + input + "<br>");
          document.write("Tip Percentage : " + tipPercentage + "%<br>");
          document.write("Tip Amount : " + tipAmount + "<br>");
          document.write("Payment Method  : Card <br>");
          document.write("Transaction Charges : " + serviceCharge + "<br>");

          document.write("New Bill : " + finalAmount + "<br></h1>");
        } else if (paymentMethod == 2) {
          if (input >= 10000) {
            var discount = input * 0.1;
            var finalAmount = subTotal - discount;
            document.write("<h1>Total Bill : " + input + "<br>");
            document.write("Tip Percentage : " + tipPercentage + "%<br>");
            document.write("Tip Amount : " + tipAmount + "<br>");
            document.write("Payment Method  : cASH <br>");
            document.write("discount : " + discount + "<br>");

            document.write("New Bill : " + finalAmount + "<br></h1>");
          } else {
            document.write("<h1>Total Bill : " + input + "<br>");
            document.write("Tip Percentage : " + tipPercentage + "%<br>");
            document.write("Tip Amount : " + tipAmount + "<br>");
            document.write("Payment Method  : cASH <br>");
            document.write("New Bill : " + subTotal + "<br></h1>");
          }
        }
      } else {
        document.write("Only 5%,10% or 15% tip allowed");
        document.write("<h1>Total Bill : " + input + "<br></h1>");
      }
    }
  } else {
    var paymentMethod = prompt("Enter Payment Method\n1)Card \n2)Cash");
    if (paymentMethod == 1) {
      var servicesCharge = input * 0.02;
      var subTotal = input + servicesCharge;
      document.write("<h1> Bill : " + input + "<br></h1>");
      document.write("<h1>Transaction Charges : " + servicesCharge + "</br>");
      document.write("Payment Method : Card </br>");
      document.write("Your Total Bill is : " + subTotal + "</br></h1>");
    } else if (paymentMethod == 2) {
      if (input >= 10000) {
        var discount = input * 0.1;
        var totalAmount = input - discount;
        document.write("<h1> Bill : " + input + "<br></h1>");

        document.write("<h1>Discount : " + discount + "</br>");
        document.write("Payment Method : Cash </br>");
        document.write("Your Total Bill is : " + totalAmount + "</br></h1>");
      } else {
        document.write("<h1> Bill : " + input + "<br></h1>");

        document.write("Payment Method : Cash </br>");
        document.write("Your Total Bill is : " + input + "</br></h1>");
      }
    }
    //  document.write("<h1>Total Bill : " + input + "<br></h1>");
  }
}