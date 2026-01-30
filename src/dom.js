import { createProject , getProjects , deleteProject , createToDo , deleteTodo ,getProjectid , saveProjects } from "./app";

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
        newToDo.dataset.id = currtodo.id;
        newToDo.classList.add("toDoBar");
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
        editToDO.dataset.id = currtodo.id;
        const div = document.createElement("div");
        // inside div
        const deleteToDo = document.createElement("button");
        deleteToDo.classList.add("deleteToDo");
        deleteToDo.textContent = "Delete";
        deleteToDo.dataset.id = currtodo.id;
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
const form = document.querySelector(".formElement");
let editingTodoId = null;   // ← ADD THIS
let editingProjectId = null; // ← ADD THIS
(()=> {
    const formclose = document.querySelector(".formclose");
    formclose.addEventListener("click",() => {
        form.reset();
        if (editingTodoId !== null) {
            editingTodoId = null;
            editingProjectId = null;
        }
        formWindow.style.display = "none";
    });
})();

function fillForm(data) {
    form.elements["title"].value = data.title || "";
    form.elements["description"].value = data.description || "";
    form.elements["duedate"].value = data.dueDate || "";
    form.elements["priority"].value = data.priority || "";
    form.elements["notes"].value = data.notes || "";   // ← textarea
}
function updateTodo(editingProjectId, editingTodoId,data){
    const prj = getProjectid(editingProjectId);
    if (!prj) return;
    const arrToDo = prj.todos;
    const setToDO = arrToDo.find(curr => curr.id === editingTodoId);
    if (!setToDO) return;
    setToDO.title = data.title;
    setToDO.description = data.description;
    setToDO.dueDate  = data.duedate;
    setToDO.priority = data.priority;
    setToDO.notes = data.notes;
    saveProjects(getProjects());
}
const openToDo = document.querySelector(".openToDo");
function showToDo(prjId,toDoId){
    openToDo.innerHTML = "";
    const prj = getProjectid(prjId);
    if (!prj) return;
    const arrToDo = prj.todos;
    const setToDO = arrToDo.find(curr => curr.id === toDoId);
    if (!setToDO) return;
    const showToDo = document.createElement("div");
    showToDo.classList.add("showToDo");
    // inside showToDo
    const showToDoName = document.createElement("div");
    showToDoName.classList.add("showToDoName");
    showToDoName.textContent = setToDO.title;
    const showToDoDescription = document.createElement("div");
    showToDoDescription.classList.add("showToDoDescription");
    showToDoDescription.textContent = setToDO.description;
    const showToDoPriority = document.createElement("div");
    showToDoPriority.classList.add("showToDoPriority");
    showToDoPriority.textContent = setToDO.priority;
    if(setToDO.priority === "low"){
        showToDoPriority.style.color = "green";
    }
    else if(setToDO.priority === "medium"){
        showToDoPriority.style.color = "lightblue";
    }
    else{
        showToDoPriority.style.color = "red";
    }
    const showToDoNotes = document.createElement("div");
    showToDoNotes.classList.add("showToDoNotes");
    showToDoNotes.textContent = setToDO.notes;
    const showToDoClose = document.createElement("span");
    showToDoClose.classList.add("showToDoClose");
    showToDoClose.innerHTML = "&#10060;";
    showToDo.append(showToDoName,showToDoDescription,showToDoPriority,showToDoNotes,showToDoClose);
    openToDo.append(showToDo);
}
(() => {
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
        if (editingTodoId !== null) {
            updateTodo(editingProjectId, editingTodoId,data);   // edit = replace
            renderWorkspace(activeProjId);
            form.reset();
            formWindow.style.display = "none";
            editingTodoId = null;
            editingProjectId = null;
            return;
        }
        createToDo(data.title,data.description,data.duedate,data.priority,data.notes,activeProjId);
        renderWorkspace(activeProjId);
        form.reset();
        formWindow.style.display = "none";
    });
})();

(() => {
    workspace.addEventListener("click",(e) => {
        if(e.target.classList.contains("deleteToDo")){
            const arrCurrprj = Array.from(document.querySelectorAll(".currprj"));
            const activePrj = arrCurrprj.find(currPrj => currPrj.classList.contains("active"));
            const prjId = activePrj.dataset.id;
            const toDoId = e.target.dataset.id;
            deleteTodo(prjId,toDoId);
            renderWorkspace(prjId);
        }
        else if(e.target.classList.contains("editToDO")){
            formWindow.style.display = "flex";
            const arrCurrprj = Array.from(document.querySelectorAll(".currprj"));
            const activePrj = arrCurrprj.find(currPrj => currPrj.classList.contains("active"));
            const prjId = activePrj.dataset.id;
            editingProjectId = prjId;              // ← ADD
            editingTodoId = e.target.dataset.id;   // ← ADD
            const prj = getProjectid(prjId);
            const toDoId = e.target.dataset.id;
            const arrToDo = prj.todos;
            const setToDO = arrToDo.find(curr => curr.id === toDoId);
            if (!setToDO) return; // safety check
            const data = {
                title: setToDO.title ?? "",
                description: setToDO.description ?? "",
                dueDate: setToDO.dueDate ?? "",
                priority: setToDO.priority ?? "",
                notes: setToDO.notes ?? ""
            };
            fillForm(data);
        }
        else if(e.target.classList.contains("toDoBar")){
            openToDo.style.display = "flex";
            const arrCurrprj = Array.from(document.querySelectorAll(".currprj"));
            const activePrj = arrCurrprj.find(currPrj => currPrj.classList.contains("active"));
            const prjId = activePrj.dataset.id;
            const toDoId = e.target.dataset.id;
            showToDo(prjId,toDoId);
        }
    });
})();
(() => {
    openToDo.addEventListener("click" ,(e) => {
        if(e.target.classList.contains("showToDoClose")){
            openToDo.style.display = "none";
        }
    });
})();
