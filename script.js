// Cargar tareas desde almacenamiento
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Mostrar tareas
function renderTasks(){

let list = document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

let li = document.createElement("li");

let span = document.createElement("span");
span.textContent = task;

let button = document.createElement("button");
button.textContent = "Eliminar";
button.onclick = ()=> deleteTask(index);

li.appendChild(span);
li.appendChild(button);

list.appendChild(li);

});

// Guardar en nube simulada
localStorage.setItem("tasks",JSON.stringify(tasks));

}

// Agregar tarea
function addTask(){

let input = document.getElementById("taskInput");

if(input.value.trim()==="") return;

tasks.push(input.value);

input.value="";

renderTasks();

}

// Eliminar tarea
function deleteTask(index){

tasks.splice(index,1);

renderTasks();

}

// API clima real
fetch("https://api.open-meteo.com/v1/forecast?latitude=23.2494&longitude=-106.4111&current_weather=true")
.then(response=>response.json())
.then(data=>{

document.getElementById("weather").innerText =
"Temperatura: "+data.current_weather.temperature+"°C";

})
.catch(()=>{

document.getElementById("weather").innerText =
"No se pudo cargar el clima";

});

// Inicializar
renderTasks();
