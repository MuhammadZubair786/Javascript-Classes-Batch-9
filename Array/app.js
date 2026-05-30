// var arr = [];
// var inp1 = prompt("Enter Company Name 1: ");
// var inp2 = prompt("Enter Company Name 2 : ");
// var inp3 = prompt("Enter Company Name 3 : ");
// var inp4 = prompt("Enter Company Name 4 : ");
// var inp5 = prompt("Enter Company Name 5 : ");
// if (inp1) {
//   arr.push(inp1);
// }
// if (inp2) {
//   arr.push(inp2);
// }
// if (inp3) {
//   arr.push(inp3);
// }
// if (inp4) {
//   arr.push(inp4);
// }

// if (inp5) {
//   arr.push(inp5);
// }
// console.log(arr)

// // document.write("<h1>List Of All company : " + arr + "</h1>");
// document.write("<select>")
// document.write("<option disabled selected>Select Company</option>")
// if(arr[0]!=undefined){
// document.write("<option>"+arr[0]+"</option>")
// }
// if(arr[1]!=undefined){
// document.write("<option>"+arr[1]+"</option>")
// }
// if(arr[2]!=undefined){
// document.write("<option>"+arr[2]+"</option>")
// }
// if(arr[3]!=undefined){
// document.write("<option>"+arr[3]+"</option>")
// }
// if(arr[4]!=undefined){
// document.write("<option>"+arr[4]+"</option>")
// }
// document.write("</select>")

// index number start 0
// length count start 1

var arr = ["Zebtech", "Smit", "Aptech", "Navtac", "Gc University","Ai","test"];
document.write("old Array :  " + arr);


var userIndex = prompt("Enter Index Number For Update Data (start 0 to "+(arr.length-1)+")  " + arr);
if(isNaN(userIndex)){ //jb user is ma character enter kara 
    alert("Enter Only Number")
}
else if (arr.length < userIndex) {
  alert("Bhai element itna nhi ha ");
} else if (userIndex == "" || userIndex==null) {
  alert("bhai index number enter karnei tei");
} else {
    

    
  var deleteStatus = prompt(
    "Do you want to delete any Element(Enter y for yes)",
  );
  if (deleteStatus == "y" || deleteStatus == "Y") {
    var deleteCount = +prompt("Enter Count Delete Element");
    if (isNaN(deleteCount)) {
      alert("Bhai only Number Enter Karna tya");
    } else {
      arr.splice(userIndex, deleteCount);
      document.write("<br/>New Array :  " + arr);
    }
  } else {
  }
}
