import Project from "./project";
import Todo from "./todo";
import { localStorage , saveProjects } from "./storage"
const projectList = [];
function createProject(name) {
    let newProject  = new Project(name);
    projectList.push(newProject);
}
function createToDo(title,description,dueDate,priority,notes,projectid){
    let newToDO = new Todo(title,description,dueDate,priority,notes);
    let idx = projectList.findIndex(project => project.id === projectid);
    projectList[idx].addTodo(newToDO);
}
function initApp(){
    const storedproject = localStorage();
    if(storedproject.length === 0){
        createProject("Default");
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
export { createProject , createToDo , initApp , deleteProject , deleteTodo ,
    getProjectid , getProjects };