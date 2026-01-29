import { createProject , getProjects , deleteProject } from "./app";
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
        if(index === activeProject) newProject.classList.add("active");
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
            putName()
        }        
    })
})();

