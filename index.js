const tasks=[];
const textInput=document.getElementById("input-text");
const dateInput=document.getElementById("input-date");
const addbutton=document.getElementById("add-btn");
let taskId=0;
function generateTaskId()
{
    return taskId++;
}
function addTask()
{
    const text=textInput.value;
    const date=dateInput.value;
    if(text && date)
    {
        const task={
            id:generateTaskId(),
            text,
            date,
            completed:false
        };
        tasks.push(task);
        console.log(tasks);
        textInput.value="";
        dateInput.value="";
        renderTasks();
    }

}
addbutton.addEventListener("click",addTask);


function clearTask(){
    document.getElementById("input-text").value="";
    document.getElementById("input-date").value="";
}
document.getElementById("clear-btn").addEventListener("click",clearTask);


function renderTasks(){
    const taskElement=document.getElementById("tasks");
    taskElement.innerHTML="";
    tasks.forEach((task)=>{
        const taskItem=createItem(task,tasks);
        taskElement.appendChild(taskItem);

    })
}

function createItem(task,tasks){
    const taskItem=document.createElement("div");
    taskItem.className="task-item";
    const checkbox=document.createElement("input");
    checkbox.type="checkbox";
    checkbox.checked=task.completed;
    checkbox.disabled=task.completed?true:false;
    checkbox.addEventListener("change",()=>{
        task.completed=checkbox.checked;
        renderTasks();
    });
    const text=document.createElement("p");
    text.textContent=`${task.text} || ${task.date}`;
    const deleteButton=document.createElement("button");
    deleteButton.textContent="Delete";
    deleteButton.addEventListener("click",()=>{
        const index=tasks.findIndex(t=>t.id===task.id);
        if(index!==-1)
        {
            tasks.splice(index,1);
            renderTasks();
        }
    });
    taskItem.appendChild(checkbox);
    taskItem.appendChild(text);
    taskItem.appendChild(deleteButton);
    return taskItem;

    
}