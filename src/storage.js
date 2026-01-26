const storage_key = "projects_toDo";

export function localStorage(){
    return JSON.parse(localStorage.getItem(storage_key));
}

export function saveProjects(projectList){
    localStorage.setItem(storage_key,JSON.stringify(projectList));
}