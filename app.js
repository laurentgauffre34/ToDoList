const input = document.querySelector(".input");
const btn = document.querySelector(".btn");
const task = document.querySelector(".task");

btn.addEventListener("click", () => {
    if(input.value === "") {
        alert("Veuillez entrer une tâche");
    }
    else {
        task.innerHTML += `
                        <div class="tasks">
                        <span class="text">${input.value}</span>
                        <button class="delete"><i class="fa-solid fa-trash"></i></button>
                        </div>    
                            `
    }

    input.value = "";

    let current_task = document.querySelectorAll(".delete");
    for(let i = 0; i < current_task.length ; i++) {
        current_task[i].onclick = function () {
            this.parentNode.remove();
        }
    }

    let current = document.querySelectorAll(".tasks");
    for(let i = 0; i < current.length; i++) {
        current[i].onclick = function () {
            this.classList.toggle("completed");
        }
    }
});
