 var count=0//to count the value
 var vbn1=document.querySelector("#para1")//total saving div tag
 var butval=document.getElementById("but")//click to add student button
 butval.addEventListener("click",function(){//function to click add student button
 var name1=document.querySelector(".nameinput").value//get the name input box
 var subject1=document.querySelector(".subjectinput").value//get the subject input box
 var class1=document.querySelector(".classsinput").value//get the class input box
 var date1=document.querySelector(".dateeinput").value
 console.log(date1)//get the date box
 var newvalue=document.createElement("div")//create a  child div to accept the value from input from user
 var deletebutton=document.createElement("button")//create a childbutton that will be display in parent div 
 deletebutton.innerHTML="delete"//inside the del button
 deletebutton.style.backgroundColor="orangered"
 deletebutton.style.fontSize="75%"//style apply in js
 deletebutton.addEventListener("mouseout",function(){
      deletebutton.innerHTML="<img src='delete.png' style='width:50px; height:50px;'>"
      
    })//function when we mouseout on the del button it will be back to button
//deletebutton.addEventListener("mouseout",function(){
  //  deletebutton.textContent="delete"
//})
if(name1!==""&&subject1!==""&&class1!==""){//alert msg
 count++//count=count+1
  
 newvalue.innerHTML=`name: ${name1}|subject: 
 ${subject1}|class: ${class1}|Date: ${date1} `//div child element,create in js it will be append to parent div
 newvalue.appendChild(deletebutton)//delete button will appear next to data
 var vbn=document.querySelector(".order") // get value from main parent div
 vbn.appendChild(newvalue)//appendchild with parent div

 vbn1.innerHTML=`Totalcount:${count}`//addition count
 
}
else{
    alert("eneter value")
}
 deletebutton.addEventListener("click",function(){//remove data
    newvalue.remove()
      count--
      vbn1.innerHTML=`Totalcount:${count}`//reduce data count
      console.log(count)
      
    })
 })
    
 







   
