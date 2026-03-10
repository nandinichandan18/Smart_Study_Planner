const timerDisplay=document.getElementById('timerDisplay');
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
    if (taskInput.value.trim() === "") return;

    const task = {
        id: Date.now(),
        text: taskInput.value
    };

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";

    loadTask();
});

function loadTask() {
    taskList.innerHTML = "";

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        const div = document.createElement("div");

        div.className = "task-card";

        div.innerHTML = `
            <span>${task.text}</span>
            <button onclick="deleteTask(${task.id})">Done</button>
        `;

        taskList.appendChild(div);
    });
}

function deleteTask(id) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(task => task.id !== id);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTask();
}

loadTask();

//function
document.addEventListener('DOMContentLoaded',()=>{
    const timerDisplay=document.getElementById('timerDisplay');
    const startTimerBtn=document.getElementById('startTimerBtn');
    if(!timerDisplay || !startTimerBtn){
        console.error("Critical Error: Element not found in DOM!");
    return;
    }
    let timeLeft=1500;
    let timerId=null;

    function startTimer(){
        if(timerId)
            clearInterval(timerId);
        timerId=setInterval(()=>{
            timeLeft--;
            const mins=Math.floor(timeLeft/60);
            const sec= timeLeft%60;
            timerDisplay.innerText=`${mins}:${sec <10 ? '0':''}${sec}`
            if(timeLeft<=0){
            clearInterval(timerId);
            alert("Focus session finished! Time for break.");
            timeLeft=1500;
            timerDisplay.innerText="25:00";
        }
        },1000);
    }
startTimerBtn.addEventListener('click',startTimer);
});
