export default class Project{
    constructor(name){
        this.id = crypto.randomUUID();//project id
        this.name = name;
        this.todos = [];
    }
    addTodo(todo){
        this.todos.push(todo);
    }
    removeTodo(index){
        this.todos.splice(index,1);
    }
}