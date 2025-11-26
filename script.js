const input = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

//try to load saved tods from local storage
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];


function saveTodos() {
    //to save todo array to local storage
    localStorage.setItem('todos', JSON.stringify(todos));
}

//creating DOM node for a todo obj and add it to the list

function createTodoNode(todo, index) {
    const li = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", () => {

        todo.completed = checkbox.checked;

        // yet to add visual feedback(strike through) 
         textSpan.style.textDecoration = 'line-through';
    
        saveTodos();


    })

    // text of the todo 
    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';

    if (todo.completed) {
        textSpan.style.textDecoration = 'line-through';
    }
    //double click listener to edit todo note 
    textSpan.addEventListener("dblclick", () => {
        const newText = prompt("Edit todo", todo.text);
        if (newText !== null) {
            todo.text = newText.trim();
            textSpan.textContent = todo.text;
            saveTodos();
        }
    })

    // delete todo button 
    const delBtn = document.createElement('button');
    delBtn.textContent = "Delete";
    delBtn.addEventListener('click', () => {
        todos.splice(index, 1);
        render();
        saveTodos();
    })

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delBtn);
    return li ;


}


// rendering the saved todos 
function render() {
    list.innerHTML = '';

    // recreate each item 
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node);
    });


}


function addTodo() {
    const text = input.value.trim();
    if (!text) {
        return
    }

    //pushing new todo obj 
    todos.push({ text, completed: false });
    input.value = '';
    render()
    saveTodos()
}

addBtn.addEventListener("click", addTodo);
render();