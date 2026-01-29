const storage_key = "projects_toDo";

export function loadStorage() {
    const raw = localStorage.getItem(storage_key);
    return raw ? JSON.parse(raw) : [];
}

export function saveProjects(projectList){
    localStorage.setItem(storage_key,JSON.stringify(projectList));
}