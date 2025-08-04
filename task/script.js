//Golam Muktadir
//Select items from html file |DOM
const todoForm=document.getElementById('todo-form');
const todoInput=document.getElementById('todo-input');
const todoList=document.getElementById('todo-list');
const taskCount = document.getElementById('taskCount');
const alertContainer = document.getElementById('alertContainer');

// Blank array to store todo items
let todos=[];
//Task counter
let taskcounter=0;


function renderTodos(){
    //clear existing list
    todoList.innerHTML='';

    todos.forEach((todo,index) => {
        const li=document.createElement('li');
        li.className="list-group-item d-flex justify-content-between align-items-center";
        li.textContent=todo;
        

        // Create button container
        const buttonContainer = document.createElement('div');

        
        //Create a delete button 
        const deleteBtn=document.createElement("button");
        deleteBtn.className="btn btn-danger btn-sm";
        deleteBtn.textContent="Delete";

        //click event on delete button
        deleteBtn.addEventListener("click",()=>{
            deleteTodo(index);
        });
        //append todo after click the button
         li.appendChild(deleteBtn);

        // Create an Done button
        const doneBtn = document.createElement("button");
        doneBtn.className = "btn btn-primary btn-sm";
        doneBtn.textContent = "Done";
        doneBtn.addEventListener("click", () => {
            li.style.textDecoration=li.style.textDecoration=== 'line-through' ? 'none' : 'line-through';
        });

        // Append buttons to container
        buttonContainer.appendChild(doneBtn);
        buttonContainer.appendChild(deleteBtn);
        
        // Append button container to list item
        li.appendChild(buttonContainer);
        //append li to ul
        todoList.appendChild(li);
        
    });

} //end of renderTodos

       // Show Alert
        function showAlert(message, type) {
            const alert = document.createElement('div');
            alert.className = `alert alert-${type} alert-dismissible fade show`;
            alert.role = 'alert';
            alert.innerHTML = `
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            `;
            alertContainer.appendChild(alert);
            setTimeout(() => {
                alert.classList.remove('show');
                alert.classList.add('fade');
                setTimeout(() => alert.remove(), 150);
            }, 3000);
        }
// Update Task Count
        function updateTaskCount() {
            taskCount.textContent = taskcounter;
        }

function addTodo(todoText){
    //logic to prevent empty todo
    if(todoText.trim()===""){
        showAlert('Can not be blank, Please enter a task', 'danger');
        return;
    }

    todos.push(todoText.trim());
    //task counter
    taskcounter++;
    updateTaskCount();
    renderTodos();
    todoInput.value="";
}
//Delete todo
function deleteTodo(index){
    todos.splice(index,1);
   //task counter
    taskcounter--;
    updateTaskCount();
    renderTodos();
    
}

// Update todo
function updateTodo(index) {
    // Get the current todo text
    const currentTodo = todos[index];
    
    // Create an input field for editing
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentTodo; //current todo item in input field
    input.className = 'form-control';
    
    // Get the list item to be updated
    const li = todoList.children[index];
    li.innerHTML = ''; // Clear existing content
    li.appendChild(input);
    
    // Create save button
    const saveBtn = document.createElement('button');
    saveBtn.className = 'btn btn-success btn-sm';
    saveBtn.textContent = 'Update';
    
    // Create cancel button
    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'btn btn-secondary btn-sm';
    cancelBtn.textContent = 'Cancel';
    
    // Append buttons
    li.appendChild(saveBtn);
    li.appendChild(cancelBtn);
    
    // Save button event listener
    saveBtn.addEventListener('click', () => {
        const newText = input.value.trim();
        if (newText === '') {
            alert('Empty field! Input todo items');
            return;
        }
        todos[index] = newText;
        renderTodos();
    });
    
    // Cancel button event listener
    cancelBtn.addEventListener('click', () => {
        renderTodos();
    });
    
}
// end update todo

todoForm.addEventListener('submit',function(e){
    e.preventDefault();
    addTodo(todoInput.value);
});
