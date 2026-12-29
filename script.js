// ---------- Elements ---------
const form = document.querySelector('#todo-form')
const input = document.querySelector('#todo-input')
const list = document.querySelector('#todo-list')
const emptyMessage = document.querySelector('#empty-message')
const counter = document.querySelector('#counter')
// ---------- State: the single source of truth ---------

let tasks = [
    { id: 1, text: 'Learn JavaScript', done: true },
    { id: 2, text: 'Build my first todo list', done: false },
    { id: 3, text: 'Have fun with React', done: false },
]

// ---------- Actions: change the state, then render ---------

function addTask(text) {
    let nextId = tasks.length
    let newTask = { id: nextId + 1, text: text, done: false }
    tasks = [...tasks, newTask]
    input.value = ""
    render()

}

function toggleTask(id) {
    tasks = tasks.map((item) => {
        if (item.id === id) {
            return { ...item, done: !item.done }
        }
        return item
    })
}
function deleteTask(id) {
    tasks = tasks.filter((item) => {
        if (item.id !== id) {
            return item
        }
    })
}
// ---------- Render: build the whole UI from the state ---------

function render() {
    list.innerHTML = ''
    tasks.forEach((task) => {
        const li = document.createElement("li")
        const label = document.createElement("span")
        const checkboxs = document.createElement("input")
        const deletebutton = document.createElement("button")
        checkboxs.type = "checkbox"
        deletebutton.classList.add("delete")

        checkboxs.checked = task.done

        label.textContent = task.text
        deletebutton.textContent = "×"

        li.append(checkboxs)
        li.append(label)
        li.append(deletebutton)
        list.append(li)

        if (task.id === 1) {
            const firstLi = list.firstChild.firstChild
            firstLi.classList.add("done")
        }
        task.done ? label.classList.add("done") : label.classList.remove("done")

        checkboxs.addEventListener("change", (event) => {
            event.preventDefault()
            toggleTask(task.id)
            task.done = event.target.checked
            task.done ? li.classList.add("done") : li.classList.remove("done")
            render()
        })

        deletebutton.addEventListener("click", (event) => {
            event.preventDefault()
            deleteTask(task.id)
            let result = event.target.parentElement
            result.remove
            render()
        })

    }

    )
    let remaining = 0
    tasks.filter((item) => {
        if (item.done === false) {
            remaining += 1
        }
    })
    if (remaining > 0) {
        emptyMessage.hidden = true
        remaining === 1 ? counter.textContent = `${remaining} task left` : counter.textContent = `${remaining} tasks left`
    }
    else if (tasks.length === 0) {
        counter.textContent = ""
        emptyMessage.hidden = false

    }
    else {

        counter.textContent = "all done!"
    }

}

// ---------- Events ---------

form.addEventListener('submit', (event) => {
    event.preventDefault()
    let text = input.value.trim()
    if (text === "") {
        input.console.error();
    }
    addTask(text)
})

// ---------- First render ---------
render()