let tasks = [];
function addTask() {
  let input =document.getElementById("taskinput");
  let task = input.value;
  
  
  if (task=== "") return;
  input.value = "";
  displayTasks();
}
Function dipalyTasks() {
  let list = document.getElementById=("tasklist");
  list.innerHTML = "";
  
  tasks.forEach ((task,index) => {
    let li = document.createElement("li");
    list.innerHTML = 
    $(task)
    <button onclick="deleteTask(${index})"></button>
    ;
    list.appendChild(li);
    )};
  }
  
  Function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}
