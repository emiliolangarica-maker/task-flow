Notification.requestPermission();

const newTaskInput = document.getElementById('new-task');
const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const completedFilterButton = document.getElementById('filter-completed');
const allFilterButton = document.getElementById('filter-all');
const pendingFilterButton = document.getElementById('filter-pending');
const taskCountLabel = document.getElementById('task-count');
const stopwatchDisplay = document.getElementById('stopwatch-display');
const startStopwatchButton = document.getElementById('start-stopwatch');
const pauseStopwatchButton = document.getElementById('pause-stopwatch');
const resetStopwatchButton = document.getElementById('reset-stopwatch');
const startTimerButton = document.getElementById('start-timer');
const pauseTimerButton = document.getElementById('pause-timer');
const resetTimerButton = document.getElementById('reset-timer');
const timerMinutesInput = document.getElementById('timer-minutes');
const timerDisplay = document.getElementById('timer-display');

let activeFilter = 'all';
allFilterButton.classList.add('active-filter');
let tasks = JSON.parse(localStorage.getItem('guardadas')) || [];

// Recuperar tareas guardadas

tasks.forEach(function(task) {
    renderTask(task);
})

// Funciones

function renderTask(task) {
    const taskElement = document.createElement('p')
    taskList.appendChild(taskElement)
    taskElement.textContent = task.texto;

    if (task.completada) {
        taskElement.classList.add('completed');
    }
    else {
        taskElement.classList.remove('completed');
    }

    const deleteTaskButton = document.createElement('button');
    deleteTaskButton.classList.add('delete-task');
    deleteTaskButton.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg"
        width="18" height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round">
        <path d="M3 6h18"/>
        <path d="M8 6V4h8v2"/>
        <path d="M19 6l-1 14H6L5 6"/>
        <path d="M10 11v6"/>
        <path d="M14 11v6"/>
    </svg>
`;

    deleteTaskButton.addEventListener('click', function(event) {
    event.stopPropagation();
    taskElement.remove();
    updateTaskCount();
    const taskIndex = tasks.indexOf(task);
    tasks.splice(taskIndex, 1);
    localStorage.setItem('guardadas', JSON.stringify(tasks));
    })

    taskElement.appendChild(deleteTaskButton);

    taskElement.addEventListener('click', function() {
        taskElement.classList.toggle('completed');
        task.completada = !task.completada;
        localStorage.setItem('guardadas', JSON.stringify(tasks));
        updateTaskCount();
        applyTaskFilter();
});
    
}

function addTask(event) {

    event.preventDefault();

    if(newTaskInput.value.trim() === '') {
        return;
    }


    const newTask = {
    texto: newTaskInput.value.trim(),
    completada: false
    };

    tasks.push(newTask);

    localStorage.setItem('guardadas', JSON.stringify(tasks));

    renderTask(newTask);

    applyTaskFilter();
    updateTaskCount();
    newTaskInput.value = ''
};


function applyTaskFilter() {
    const taskElements = taskList.querySelectorAll('p');

    taskElements.forEach(function(taskElement) {
        if (activeFilter === 'all') {
            taskElement.style.display = 'flex';
        }
        else if (activeFilter === 'pending' && taskElement.classList.contains('completed')) {
            taskElement.style.display = 'none';}

        else if(activeFilter === 'completed' && !taskElement.classList.contains('completed')) {
            taskElement.style.display = 'none';  
        }
        else {
        taskElement.style.display = 'flex';
        }
    })
}

function updateTaskCount () {
    const taskElements = taskList.querySelectorAll('p');
    const totalTasks = taskElements.length;
    let completedTasks = 0;
    taskElements.forEach(function(taskElement) {
        if (taskElement.classList.contains('completed')) {
            completedTasks++;
        }
    });

    if (totalTasks === 0) {
    taskCountLabel.textContent = 'No tienes tareas pendientes';
    } else {
    taskCountLabel.textContent = `${completedTasks} de ${totalTasks} completadas`;
}
} 

// EventListeners

taskForm.addEventListener('submit', addTask);

completedFilterButton.addEventListener('click', function() {
    activeFilter = 'completed'
    completedFilterButton.classList.add('active-filter');
    allFilterButton.classList.remove('active-filter');
    pendingFilterButton.classList.remove('active-filter')
    applyTaskFilter()
})

allFilterButton.addEventListener('click', function() {
    activeFilter = 'all'
    allFilterButton.classList.add('active-filter');
    completedFilterButton.classList.remove('active-filter');
    pendingFilterButton.classList.remove('active-filter')
    applyTaskFilter();
})

pendingFilterButton.addEventListener('click', function() {
    activeFilter = 'pending'
    pendingFilterButton.classList.add('active-filter');
    completedFilterButton.classList.remove('active-filter');
    allFilterButton.classList.remove('active-filter');
    applyTaskFilter();
})

startStopwatchButton.addEventListener('click', startStopwatch);
pauseStopwatchButton.addEventListener('click', pauseStopwatch);
resetStopwatchButton.addEventListener('click', resetStopwatch);
startTimerButton.addEventListener('click', startTimer);
pauseTimerButton.addEventListener('click', pauseTimer);
resetTimerButton.addEventListener('click', resetTimer);

//  Actualizaciones
    applyTaskFilter();
    updateTaskCount();

// Cronometro

let elapsedSeconds = 0
let stopwatchIntervalId = null;
 
function startStopwatch() {
    if(stopwatchIntervalId !== null) {
        return;
    }
    stopwatchIntervalId = setInterval(function () {
    elapsedSeconds++;
    const elapsedMinutes = Math.floor(elapsedSeconds / 60);
    const secondsInMinute = elapsedSeconds % 60;
    const formattedSeconds = String(secondsInMinute).padStart(2, '0');
    stopwatchDisplay.textContent = `${elapsedMinutes}:${formattedSeconds}`;
}, 1000)}

function pauseStopwatch() {
    clearInterval(stopwatchIntervalId);
    stopwatchIntervalId = null;
}

function resetStopwatch() {
    clearInterval(stopwatchIntervalId);
    stopwatchIntervalId = null;
    stopwatchDisplay.textContent = '0:00'
    elapsedSeconds = 0;   
}

// Temporizador

let timerIntervalId = null;

function startTimer() {
    if (timerIntervalId !== null) {
        return;
    }
    let remainingSeconds = Number(timerMinutesInput.value) * 60
    timerDisplay.textContent = formatTime(remainingSeconds)
    timerIntervalId = setInterval(function () {

        remainingSeconds--; 
        timerDisplay.textContent = formatTime(remainingSeconds);

        if(remainingSeconds === 0) {
            clearInterval(timerIntervalId);
            timerIntervalId = null;
            new Notification ('Temporizador', {
                body: 'Tu tiempo se ha acabado, pescado'
            })
        }
        formattedSeconds = String(remainingSeconds).padStart(2, '0')
        
        
    }, 1000)  
}

function pauseTimer() {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
}

function resetTimer() {
    clearInterval(timerIntervalId);
    timerDisplay.textContent = '0:00'
    timerIntervalId = null
}

// Formato

function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60)
    let formattedSeconds = String(seconds % 60).padStart(2,'0')
    return `${minutes}:${formattedSeconds}`
}