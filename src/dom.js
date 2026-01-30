import { createProject , getProjects , deleteProject , createToDo } from "./app";
import Project from "./project";
export function makeProjects(activeProject){
    const arr = getProjects();
    let projectlist = document.querySelector(".projectlist");
    projectlist.innerHTML = "";
    arr.forEach((curr,index) => {
        const newProject = document.createElement("div");
        newProject.textContent = curr.name;
        newProject.dataset.name = curr.name;
        newProject.classList.add("currprj");
        newProject.dataset.id = curr.id;
        if(index === activeProject){
            newProject.classList.add("active");
            const activeProjId = curr.id;
            renderWorkspace(activeProjId);
        }
        const emo = document.createElement("span");
        emo.classList.add("cross");
        emo.innerHTML = "&#10060;";
        emo.dataset.id = curr.id;
        newProject.append(emo);
        projectlist.append(newProject);
        putName()
    });

}

function removeActive(){
    const arrCurrprj = document.querySelectorAll(".currprj");
    arrCurrprj.forEach(curr => {
        curr.classList.remove("active");
    });
}
function putName(){
    const arrCurrprj = Array.from(document.querySelectorAll(".currprj"));
    const activePrj = arrCurrprj.find(currPrj => currPrj.classList.contains("active"));
    const projectName = document.querySelector(".projectName");
    projectName.textContent = activePrj.dataset.name;
}
const workspace = document.querySelector(".workspace");
function renderWorkspace(activeProjId){
    const arr = getProjects();
    const activeIdx = arr.findIndex(curr => curr.id === activeProjId);
    const arrTodos = arr[activeIdx].todos;
    if(arrTodos.length > 0) workspace.innerHTML = "";
    else workspace.textContent = "No task yet. Create one by click on the ADD NEW TASK button";
    arrTodos.forEach(currtodo => {
        const newToDo = document.createElement("div");
        //inside newToDO
        const todoName = document.createElement("div");
        todoName.classList.add("todoName");
        todoName.textContent = currtodo.title;
        const todobutton = document.createElement("div");
        todobutton.classList.add("todobutton");
        //inside tobutton
        const newdate = document.createElement("div");
        newdate.textContent = currtodo.dueDate;
        const editToDO = document.createElement("div");
        editToDO.classList.add("editToDO");
        editToDO.textContent = "Edit";
        const div = document.createElement("div");
        // inside div
        const deleteToDo = document.createElement("button");
        deleteToDo.classList.add("deleteToDo");
        deleteToDo.textContent = "Delete";
        div.append(deleteToDo);
        todobutton.append(newdate,editToDO,div);
        newToDo.append(todoName,todobutton);
        workspace.append(newToDo);
    });

}
(() => {
    const addProject = document.querySelector(".addProject");
    addProject.addEventListener("click", () => {
        const name = prompt("Enter the Project name:");
        if(name === null || name.trim() === ""){
            alert("enter something valid");
            return;
        }
        createProject(name);
        makeProjects(0);
    });
})();

(() => {
    let projectlist = document.querySelector(".projectlist");
    projectlist.addEventListener("click" , (e) => {
        if(e.target.classList.contains("cross")){
            deleteProject(e.target.dataset.id);
            makeProjects(0);
        }
        else if(e.target.classList.contains("currprj")){
            if(e.target.classList.contains("active")) return;
            removeActive();
            e.target.classList.add("active");
            putName();
            const activeProjId = e.target.dataset.id;
            renderWorkspace(activeProjId);
        }        
    })
})();
// notes
const formWindow = document.querySelector(".formWindow");
(() => {
    const addtask = document.querySelector(".addtask");
    addtask.addEventListener("click", () => {
        formWindow.style.display = "flex";
    });
})();

// colse
(()=> {
    const formclose = document.querySelector(".formclose");
    formclose.addEventListener("click",() => {
        formWindow.style.display = "none";
    });
})();
(() => {
    const form = document.querySelector(".formElement");
    form.addEventListener("submit",(e) => {
        e.preventDefault();
        const data = {
            title: form.title.value,
            description: form.description.value,
            duedate: form.duedate.value,
            priority: form.priority.value,
            notes: form.notes.value
        }
        const arrCurrprj = Array.from(document.querySelectorAll(".currprj"));
        const activePrj = arrCurrprj.find(currPrj => currPrj.classList.contains("active"));
        const activeProjId = activePrj.dataset.id;
        createToDo(data.title,data.description,data.duedate,data.priority,data.notes,activeProjId);
        renderWorkspace(activeProjId);
        form.reset();
        formWindow.style.display = "none";
    });
})();


