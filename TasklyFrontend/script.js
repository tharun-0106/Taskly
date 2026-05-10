// Shared script for login, register, and todos pages
const SERVER_URL = "http://localhost:8081";

function showToast(message, type = "info") {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span class="toast-dot"></span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("hide");
        toast.addEventListener("animationend", () => toast.remove());
    }, 3000);
}

// Login page logic
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/login`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({email,password})
    })
    .then(Response=>{
        if(!Response.ok){
           throw new Error("Login failed!");
        }
        return Response.json();
    })
    .then(data=>{
        localStorage.setItem("token",data.token);
        window.location.href="todos.html";
    })
    .catch(error=>{
        showToast("Invalid email or password", "error");
    })
}

// Register page logic
function register() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/register`,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({email,password})
    })
    .then(Response=>{
    if(Response.ok){
        showToast("Registration successful! Please login.", "success");
        setTimeout(() => window.location.href="login.html", 1500);
    } else{
        return Response.text().then(data=>{throw new Error(data || "Registration failed!")});
    }
    }).catch(error=>{
        showToast(error.message || "Registration failed", "error");
    })
}

// Todos page logic
function createTodoCard(todo) {
    const card=document.createElement("div");
    card.className="todo-card";

    const checkbox=document.createElement("input");
    checkbox.className = "todo-checkbox"
    checkbox.type="checkbox"
    checkbox.checked=todo.isCompleted;
    checkbox.addEventListener("change",function(){
        const updatedTodo = {...todo,isCompleted:checkbox.checked}
        updateTodoStatus(updatedTodo);
    });

    const span = document.createElement("span");
    span.className = "todo-text" + (todo.isCompleted ? " done" : "");
    span.textContent=todo.title;

    const deletebtn=document.createElement("button");
    deletebtn.className = "btn-delete";
    deletebtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14"/><path d="M5 6l1 14H18"/><path d="M10 11v6M14 11v6"/></svg>`;
    deletebtn.onclick=function(){deleteTodo(todo.id);};

    card.appendChild(checkbox);    
    card.appendChild(span);    
    card.appendChild(deletebtn);    

    return card;
}

function loadTodos() {
    const token = localStorage.getItem("token"); // read fresh, not stale module-level value
    if (!token) {
        showToast("Please login first", "error");
        window.location.href = "login.html";
        return;
    }

    fetch(`${SERVER_URL}/api/v1/todo`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to get Todos");
        }
        return response.json(); // ✅ was response.text()
    })
    .then(todos => {
        updateStats(todos)
        const todoList = document.getElementById("todo-list");
        todoList.innerHTML = "";

        if (!todos || todos.length === 0) {
            todoList.innerHTML = `<p id="empty-message">No todos yet. Add one below!</p>`;
        } else {
            todos.forEach(todo => {
                todoList.appendChild(createTodoCard(todo));
            });
        }
    })
    .catch(error => {
        document.getElementById("todo-list").innerHTML =
            `<p style="color:red">${error.message}</p>`;
    });
}

function addTodo() {
    const input=document.getElementById("new-todo");
    const todoText=input.value.trim();

    fetch(`${SERVER_URL}/api/v1/todo`,{
        method:"POST",
        headers:{
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token") }`
        },
        body:JSON.stringify({title:todoText,isCompleted:false})
    })
    .then(Response=>{
        if(!Response.ok){
           throw new Error("Failed to update Todo");
        }
        return Response.text();
    })
    .then((newTodo)=>{
        input.value="";
        loadTodos()
    })
    .catch(error=>{
        showToast("Failed to add task", "error");
    })
}

function updateTodoStatus(todo) {
    fetch(`${SERVER_URL}/api/v1/todo/${todo.id}`,{
        method:"PUT",
        headers:{
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token") }`
        },
        body:JSON.stringify(todo)
    })
    .then(Response=>{
        if(!Response.ok){
           throw new Error("Failed to update Todo");
        }
        return Response.text();
    })
    .then(()=>loadTodos())
    .catch(error=>{
        showToast("Failed to update task", "error");
    })
}

function deleteTodo(id) {
    fetch(`${SERVER_URL}/api/v1/todo/${id}`,{
        method:"DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token") }`}
    })
    .then(Response=>{
        if(!Response.ok){
           throw new Error("Failed to delete Todo");
        }
        return Response.text();
    })
    .then(()=>loadTodos())
    .catch(error=>{
        showToast("Failed to delete task", "error");
    })
}

function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}

function updateStats(todos) {
    const total = todos.length;
    const done = todos.filter(t => t.isCompleted).length;

    const counterDone = document.getElementById("counter-done");
    const counterTotal = document.getElementById("counter-total");
    const fill = document.getElementById("progress-fill");

    if (counterDone) counterDone.textContent = done;
    if (counterTotal) counterTotal.textContent = total;
    if (fill) fill.style.width = total === 0 ? "0%" : `${Math.round((done / total) * 100)}%`;
}

// Page-specific initializations
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("todo-list")) {
        loadTodos();
    }
});
