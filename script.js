
let btn=document.getElementById('addBtn');
let screen = document.getElementById('screen');
let notice=document.getElementById('alertnote');
let toDoList=[];

let mainScreen=document.getElementById('uiListing');
function add(){

let inputVal=document.getElementById('inputAdd').value;
let inputValue=inputVal.toLowerCase();
let check=toDoList.find((item)=>inputValue==item);
if(check){
    notice.innerHTML="Item already exist";
    notice.style.color='red';
    
}else if(inputVal==""){

    alert('Nothing to add to your list')
     notice.innerHTML="";

    
}

else{
     notice.innerHTML="";
   
toDoList.push(inputValue);
 
 
uiUpdate();

}

}

function uiUpdate(){
  
    mainScreen.innerHTML="";
  toDoList.forEach((toDoItem,index)=>{
    mainScreen.innerHTML+=`

    <div class="containerr">
        <p>${index+1}</p>
        <p>${toDoItem}</p>
        <p><button id="addBtn" onclick='del(${index})'>Delete</button></p>
    
    
    </div>
    
    `

})};

function del(para){

     toDoList.splice(para,1);
    
uiUpdate();

};