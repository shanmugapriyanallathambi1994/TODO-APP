document.addEventListener("DOMContentLoaded",()=>{
    const storedTasks = JSON.parse(localStorage.getItem('tasks'))

    if(storedTasks){
        storedTasks.forEach((task)=>tasks.push(task))
        updateTasksList();
        updateStats();
    }
})
let tasks = [];
let editIndex = null;
// LocalStorage

const saveTasks = () =>{
    localStorage.setItem('tasks',JSON.stringify(tasks))
}

//ADD
const addTask = () => {
    const taskInput = document.getElementById("taskInput");
    const text = taskInput.value.trim();

    if (text) {
        if (editIndex !== null) {
            // update existing task
            tasks[editIndex].text = text;
            editIndex = null; // reset edit mode
        } else {
            // add new task
            tasks.push({ text: text, completed: false });
        }
        saveTasks();
        updateTasksList();
        updateStats();
    }

    taskInput.value = ""; // clear input after save
};

//UPDATE
const updateTasksList= () => {
    const taskList=document.getElementById("task-list")
    taskList.innerHTML = "";
    tasks.forEach((task,index)=>{
        const listItem = document.createElement('li');

        listItem.innerHTML=`<div class="taskItem">
        <div class="task ${task.completed ? "completed":""}">
        <input type="checkbox" class="checkbox" ${task.completed ?'checked':'' }/>
        <p>${task.text}</p>
        </div>
        <div class="icons">
        <img src="./img/pen.png"  onClick="editTask(${index})"/>
        <img src="./img/delete.png"  onClick="deleteTask(${index})"/>
        </div>
        </div>
`;

listItem.addEventListener('change',()=>toggleTaskComplete(index))
taskList.append(listItem);
        
    })

}



//Progress Status

const updateStats=()=>{
    const completedTasks = tasks.filter(task=> task.completed).length
    const totalTasks = tasks.length
    const progress=(completedTasks/totalTasks)*100
    const progressBar=document.getElementById('progress')
    progressBar.style.width = `${progress}%`;
    document.getElementById('numbers').innerText=`${completedTasks}/${totalTasks}`
}

//Toggle
const toggleTaskComplete=(index)=>{
    tasks[index].completed=!tasks[index].completed;
    console.log(tasks)
    updateStats();
    updateTasksList();
    saveTasks();
    
}

//Delete 
const deleteTask = (index) => {
    tasks.splice(index,1);
    updateTasksList();
    updateStats();
    saveTasks();
}

//Edit
const editTask = (index) => {
    const taskInput = document.getElementById("taskInput");
    editIndex = index; // remember which one is being edited
    taskInput.value = tasks[index].text;
};


document.getElementById('newTask').addEventListener('click',function(e)
{
    e.preventDefault();
    addTask();
})