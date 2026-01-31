import createProjectObject from "./project";
import createTodo from "./todo";
import { loadStorage , saveProjects } from "./storage"
const projectList = [];
function createProject(name) {
    let newProject = createProjectObject(name);
    projectList.push(newProject);
    saveProjects(projectList);
}
function createToDo(title,description,dueDate,priority,notes,projectid){
    let newToDO = createTodo(title,description,dueDate,priority,notes);
    let idx = projectList.findIndex(project => project.id === projectid);
    projectList[idx].todos.push(newToDO);
    saveProjects(projectList);
}
function initApp(){
    const storedproject = loadStorage();
    if(storedproject.length === 0){
        createProject("Default");
        saveProjects(projectList);
    }
    else{
        projectList.push(...storedproject);
    }
}
function deleteProject(projectid){
    if(projectList.length === 1) return false; //null means cannot delete project if 0 so success 
    let idx = projectList.findIndex(project => project.id === projectid);
    if(idx === -1) return false;
    projectList.splice(idx,1);
    saveProjects(projectList);
    return true;
}
function deleteTodo(projectid,todoid){
    let projectIdx = projectList.findIndex(project => project.id === projectid);
    if(projectIdx === -1) return false;//null means cannot delete project if 0 so success
    let currProject = projectList[projectIdx]; 
    let todoidx = currProject.todos.findIndex(currTodo => currTodo.id === todoid);
    if(todoidx === -1) return false;
    currProject.todos.splice(todoidx,1);
    saveProjects(projectList);
    return true;
}
function getProjects(){
    return projectList;
}
function getProjectid(projectid) {
    return projectList.find(project => project.id === projectid ); 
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
export { createProject , createToDo , initApp , deleteProject , deleteTodo ,
    getProjectid , getProjects , updateTodo };