const btn = document.querySelector('.btn-add-task')
const input = document.querySelector('.input-task')
const ulTask = document.querySelector('.list-task') 
const liTask = document.querySelector('.task') 


let taskList = []

// Adicionar tarefa
btn.addEventListener('click', ()=>{

    if (input.value != '') { 
        taskList.push({
            task: input.value,
            check: false
        })
        input.value = ''
    
        addTask()
    }
})

function addTask() {
    let newLi = ''

    taskList.forEach((item, i)=>{
    
        newLi = newLi + `
            <li class="task ${item.check && 'task-done'}">
                <img src="./img/checked.png" alt="Check" onclick="checkTask(${i})">
                <p>${item.task}</p>
                <img src="./img/trash.png" alt="Lixeira" onclick="removeTask(${i})">
            </li>
        `
        
    })

    ulTask.innerHTML = newLi

    localStorage.setItem('list', JSON.stringify(taskList))
}

// Recarregar lista salva no storage

function loadTask() {
    const storageTask = localStorage.getItem('list')

    if (storageTask = '') {
        taskList = JSON.parse(storageTask)
    }

    addTask()
}


// Remover tarefa

function removeTask(i) {
    taskList.splice(i, 1)

    addTask()
}

// Concluir tarefa

function checkTask(i) {
    taskList[i].check = !taskList[i].check

    addTask()
}

loadTask()
