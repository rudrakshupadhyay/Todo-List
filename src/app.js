import Project from "./project";
import Todo from "./todo";
export const projectList = [];
function createProject(name) {
    let newProject  = new Project(name);
    projectList.push(newProject);
}
function createToDo(title,description,dueDate,priority,notes,projectid){
    let newToDO = new Todo(title,description,dueDate,priority,notes);
    let idx = projectList.findIndex(project => project.id === projectid);
    projectList[idx].addTodo(newToDO);
}