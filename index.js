let input = document.querySelector(".input");
let addBtn = document.querySelector(".addBtn")
let content = document.querySelector(".taskField");

let labelId = 1;

function addTask(){
   if(input.value == ""){
       alert("Please Enter Task Name");
       return;
   }

   let box = document.createElement("div");
   let taskDiv = document.createElement("div");
   let checkBox = document.createElement("input");
   let label = document.createElement("label");
   let remove = document.createElement("span");

   checkBox.type = "checkBox";
   checkBox.id = `label${labelId}`
   label.innerText = input.value;
   label.htmlFor = `label${labelId}`
   labelId++;
   
   taskDiv.append(checkBox);
   taskDiv.append(label);
   taskDiv.classList.add("label")
   checkBox.classList.add("checkbox")
   

   remove.innerText = '\u00d7';
   remove.classList.add("remove");

   box.append(taskDiv);
   box.append(remove);

   content.append(box);
   box.classList.add("task")

   input.value = ""
}


content.addEventListener("click",(e)=>{
    if(e.target.tagName == "LABEL" ){
        e.target.classList.toggle("mark")      
    }
    else if(e.target.tagName == "SPAN"){
        e.target.parentElement.remove()
    }
})



