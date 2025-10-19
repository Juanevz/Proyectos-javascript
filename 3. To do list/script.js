

const task_input = document.getElementById("task_input")
const add_task_btn = document.getElementById("add_task_btn")
const task_list = document.getElementById("task_list")


let task_item;

function add_task() {
    const task_text = task_input.value.trim()


    if (task_text !== "") {
        task_item =  document.createElement("li")
        task_item.innerHTML = `<span>${task_text}</span>
        <butto class="delete-btn">Eliminar<butto>
        `

        const delete_btn = task_item.querySelector(".delete-btn")
        delete_btn.addEventListener("click", delete_task)
        task_list.appendChild(task_item)
        task_input.value =""

    }

}

function toggleComplete () {
    this.classList.toggle("complete")
}

function delete_task() {
    this.parentElement.remove();

}

add_task_btn.addEventListener("click", add_task)

task_input.addEventListener("keypress", function(e){
    if (e.key === "Enter") {
        add_task()
    }
}
    )

task_list.addEventListener("click", function(e){
    if (e.target.tagName === "SPAN") {
        e.target.classList.toggle("complete")
    }
}
    )  

task_list.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete_btn")){
        e.target.parentElement.remove()
    }
    
}   
    ) 

