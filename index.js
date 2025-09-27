const textoInput = document.getElementById("input");
const botonBtn = document.getElementById("botonBtn");
const tareasDiv = document.getElementById("Tareas");

let listaTareas2 = [];

function actualizarTareas() {
    tareasDiv.innerHTML = "";

    for (let i = 0; i < listaTareas2.length; i++) {
        const div = document.createElement("div");
        div.className = "tarea";
        div.textContent = listaTareas2[i];
        tareasDiv.appendChild(div);

        const parrafo = document.createElement("p");
        parrafo.textContent = listaTareas2[i];
        div.appendChild(parrafo);

        
        const botonEliminar = document.createElement("button");
        const iconoEliminar = document.createElement("img");
        iconoEliminar.src = "eliminar.png";
        iconoEliminar.alt = "Eliminar"; 
        botonEliminar.appendChild(iconoEliminar);
        div.appendChild(botonEliminar);
        botonEliminar.addEventListener("click", () => {
            listaTareas2.splice(i, 1);
            actualizarTareas();
        
        })
    } 
     
}



function agregarTarea() {
  const tarea = textoInput.value;

    if (tarea.trim() !== "") {
        listaTareas2.push(tarea);
        actualizarTareas();
    }
    textoInput.value = "";
}

botonBtn.addEventListener("click", agregarTarea);