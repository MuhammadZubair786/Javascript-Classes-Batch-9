// var input = +prompt("Enter table Name");  //5
// var limit = +prompt("Enter Limit")      //4

// for(var i=1;i<=limit;i++){      
//     document.write(input+"&nbsp;&emsp;*&nbsp;&emsp;" + i + 
//         "&nbsp;&emsp;=&nbsp;&emsp;"+(input*i)+"<br/>") 

// }


// var arr = []
// var input = +prompt("Enter array length")
// for(var i=0;i<input;i++){
//     var userScore = +prompt("Enter Score OF player "+ (i+1))
//     arr.push(userScore)
// }

// for(var i=0;i<arr.length;i++){
//     document.writeln("<h1>Score  Of "+(i+1)+" : "+arr[i]+"</h1>")
// }


var subjectarr = []
var subjectMarks = []
var StudentnAME = prompt("Enter Student Name")

var input = +prompt("Enter Total Subject")
var totalMark = input*100
var obtainerMark =0
for(var k=0 ; k<input;k++){
    var subjectName = prompt("Enter Subject Name : ")
    subjectarr.push(subjectName)
}
for(var m=0;m<subjectarr.length;m++) {
    var marks = +prompt("Enter Subject Marks of "+subjectarr[m]+ " : ")
    if(!marks || isNaN(marks)){
        alert("Please Enter Only MARKS for "+ subjectarr[m])
        m--;
    }
    else if(marks>100){
        alert("Bhai pelase enter marks within range 0 to 100")
        m--;
    }
    else if(marks<0){
        alert("Bhai negative marks allowed nhi hn")
        m--;
    }
    else{
         subjectMarks.push(marks)
    }
  
}
for(var i=0;i<subjectMarks.length;i++){
    obtainerMark=obtainerMark+subjectMarks[i]
    // obtainerMark+=subjectMarks[i]

}

var percentage = (obtainerMark/totalMark)*100


document.write("<table>")
document.write("<tr>")
document.write("<td>Student Name</td>")
document.write("<td>"+StudentnAME+"</td>")
document.write("</tr>")
document.write("<tr>")
document.write("<td>Total Marks</td>")
document.write("<td>"+totalMark+"</td>")
document.write("</tr>")
document.write("<tr>")
document.write("<td>Obtained Marks</td>")
document.write("<td>"+obtainerMark+"</td>")
document.write("</tr>")
document.write("<tr>")
document.write("<td>percentage </td>")
document.write("<td>"+percentage+"</td>")
document.write("</tr>")

document.write("</table>")
