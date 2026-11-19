Notification.requestPermission();

const newTaskInput = document.getElementById('new-task-input');
const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const taskCountLabel = document.getElementById('task-count');

const completedFilterButton = document.getElementById('filter-completed');
const allFilterButton = document.getElementById('filter-all');
const pendingFilterButton = document.getElementById('filter-pending');

const stopwatchFilterButton = document.getElementById('filter-stopwatch');
const timerFilterButton = document.getElementById('filter-timer');
const stopwatch = document.getElementById('stopwatch')
const timer = document.getElementById('timer')

const stopwatchDisplay = document.getElementById('stopwatch-display');
const startStopwatchButton = document.getElementById('start-stopwatch');
const resetStopwatchButton = document.getElementById('reset-stopwatch');

const timerDisplay = document.getElementById('timer-display');
const timerMinutesInput = document.getElementById('timer-minutes');
const startTimerButton = document.getElementById('start-timer');
const resetTimerButton = document.getElementById('reset-timer');
const timerInputContainer = document.getElementById('timer-input-container')

const timerForm = document.getElementById('timer-form');
const stopwatchForm = document.getElementById('stopwatch-form')

const timerPlayIcon = document.getElementById('timer-play-icon');
const timerPauseIcon = document.getElementById('timer-pause-icon');

const stopwatchPlayIcon = document.getElementById('stopwatch-play-icon');
const stopwatchPauseIcon = document.getElementById('stopwatch-pause-icon');

// Filters

let activeFilter = 'pending';
pendingFilterButton.classList.add('active-filter');

// Restore save tasks

let tasks = JSON.parse(localStorage.getItem('guardadas')) || [];
tasks.forEach(function(task) {
    renderTask(task);
})

// Tasks

function renderTask(task) {
    const taskCheckBox = document.createElement('input')
    taskCheckBox.type = 'checkbox'

    const taskElement = document.createElement('p')
    taskList.appendChild(taskElement)

    const taskText = document.createElement('span')
    taskText.textContent = task.texto;

    taskElement.appendChild(taskText)

    taskCheckBox.checked = task.completada
    taskElement.prepend(taskCheckBox);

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
        taskCheckBox.checked = task.completada;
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

// Task EventListeners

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

//  Actualizaciones
    applyTaskFilter();
    updateTaskCount();


// Filtros cronotimer

timer.style.display = 'none'
stopwatchFilterButton.classList.add('active-filter')

stopwatchFilterButton.addEventListener('click', function () {
    timer.style.display = 'none'
    stopwatch.style.display = 'flex'
    stopwatchFilterButton.classList.add('active-filter')
    timerFilterButton.classList.remove('active-filter')

})

timerFilterButton.addEventListener('click', function() {
    timer.style.display = 'flex'
    stopwatch.style.display = 'none' 
    stopwatchFilterButton.classList.remove('active-filter')
    timerFilterButton.classList.add('active-filter')
})

// Cronometro

let elapsedSeconds = 0
let stopwatchIntervalId = null;
stopwatchPauseIcon.style.display = 'none';
resetStopwatchButton.style.visibility = 'hidden';

stopwatchForm.addEventListener('submit', function(event) {
    event.preventDefault();
    if (stopwatchIntervalId === null) {
        startStopwatch();
            stopwatchPlayIcon.style.display = 'none'
            stopwatchPauseIcon.style.display = 'flex'
            resetStopwatchButton.style.visibility = 'visible';
    } else {
        pauseStopwatch();
        stopwatchPlayIcon.style.display = 'flex'
        stopwatchPauseIcon.style.display = 'none'
        resetStopwatchButton.style.visibility = 'hidden';
    }
});

resetStopwatchButton.addEventListener('click', resetStopwatch);

function startStopwatch() {
    stopwatchIntervalId = setInterval(function () {
    elapsedSeconds++;
    stopwatchDisplay.textContent = formatTime(elapsedSeconds);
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
    stopwatchPlayIcon.style.display = 'flex'
    stopwatchPauseIcon.style.display = 'none'
}

// Temporizador

const timerProgress = document.getElementById('timer-progress');
let remainingSeconds = 0;
let timerIntervalId = null;
timerPauseIcon.style.display = 'none'
resetTimerButton.style.visibility = 'hidden'
timerDisplay.style.display = 'none'
timerProgress.style.display = 'none';

timerForm.addEventListener('submit', function (event) {
    event.preventDefault();

    if (timerIntervalId === null) {
        startTimer();

        if (timerIntervalId !== null){
            timerPlayIcon.style.display = 'none'
            timerPauseIcon.style.display = 'flex'
            resetTimerButton.style.visibility = 'visible'
            timerInputContainer.style.display = 'none'
            timerDisplay.style.display = 'flex'
        }

    } else {
        pauseTimer();
        timerPlayIcon.style.display = 'flex'
        timerPauseIcon.style.display = 'none'
    }
});

resetTimerButton.addEventListener('click', resetTimer);

function startTimer(event) {

    if (remainingSeconds === 0) {
        const minutes = Number(timerMinutesInput.value);

        if (!Number.isInteger(minutes) || minutes <= 0) {
        return;
    }
    remainingSeconds = minutes * 60;
    timerProgress.style.display = 'flex';
    timerProgress.max = remainingSeconds;
    timerProgress.value = 0;
    timerMinutesInput.value = '';
    }

    timerDisplay.textContent = formatTime(remainingSeconds)
    timerIntervalId = setInterval(function () {

        remainingSeconds--;
        timerProgress.value = timerProgress.max - remainingSeconds; 
        timerDisplay.textContent = formatTime(remainingSeconds);

        if(remainingSeconds === 0) {
            clearInterval(timerIntervalId);
            timerPlayIcon.style.display = 'flex';
            timerPauseIcon.style.display = 'none';
            timerDisplay.style.display = 'none'
            timerInputContainer.style.display = 'flex'
            resetTimerButton.style.visibility = 'hidden'
            timerProgress.style.display = 'none';
            timerIntervalId = null;
            new Notification ('Temporizador', {
                body: 'Tiempo terminado'
            });

        }
    }, 1000)  
}

function pauseTimer(event) {
    clearInterval(timerIntervalId);
    timerIntervalId = null;
}

function resetTimer() {
    clearInterval(timerIntervalId);
    timerDisplay.textContent = '0:00'
    timerIntervalId = null
    remainingSeconds = 0;
    timerProgress.value = 0;
    timerPlayIcon.style.display = 'flex';
    timerPauseIcon.style.display = 'none';
    timerDisplay.style.display = 'none'
    timerInputContainer.style.display = 'flex'
    resetTimerButton.style.visibility = 'hidden'
    timerProgress.style.display = 'none';
}

// Formato

function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60)
    let formattedSeconds = String(seconds % 60).padStart(2,'0')
    return `${minutes}:${formattedSeconds}`
}