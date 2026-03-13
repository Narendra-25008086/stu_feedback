function submitFeedback(){

var name = document.getElementById("name").value;
var regno = document.getElementById("regno").value;
var department = document.getElementById("department").value;
var meetingtopic = document.getElementById("meetingtopic").value;
var role = document.getElementById("role").value;
var rating = document.getElementById("rating").value;
var feedback = document.getElementById("feedback").value;

if(name=="" || regno=="" || department==""){
alert("Please fill all required fields");
return;
}

var url="https://script.google.com/macros/s/AKfycbxV4s5XFkj40Gci7BsTlmUBtrdursJIwDqiIEbIPTp0LVCUNG44CZLZNwLF89BtzllE/exec";

url += "?name=" + encodeURIComponent(name)
+ "&regno=" + encodeURIComponent(regno)
+ "&department=" + encodeURIComponent(department)
+ "&meetingtopic=" + encodeURIComponent(meetingtopic)
+ "&role=" + encodeURIComponent(role)
+ "&rating=" + encodeURIComponent(rating)
+ "&feedback=" + encodeURIComponent(feedback);

fetch(url)
.then(response => response.text())
.then(data => {

document.getElementById("popup").style.display="flex";

document.getElementById("name").value="";
document.getElementById("regno").value="";
document.getElementById("department").value="";
document.getElementById("meetingtopic").value="";
document.getElementById("role").value="";
document.getElementById("rating").value="";
document.getElementById("feedback").value="";

})
.catch(error=>{
alert("Error submitting feedback");
console.log(error);
});

}

function closePopup(){
document.getElementById("popup").style.display="none";
}