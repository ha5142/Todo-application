let todos = []; // in memory space
let currentId = 1;

export async function getAllTodo (req, res, next){
    
    res.json(todos);

}

export async function createTodo (req, res, next){

    const {task} = req.body;
    if(!task) {
        res.status(400).console.error("task is required");
        
    }
    const newTodo = {id : currentId++, task};
    todos.push(newTodo);
    res.status(201).json(newTodo);
    console.log(newTodo);




}

export async function updateTodo (req, res, next){
    
    const {id} = req.params;
    const {task} = req.body;
     if(!task) {
        res.status(400).console.error("task is required");
        
    }
    const todoIndex  = todos.findIndex(todo => todo.id == id);
    if(todoIndex !== -1){


    todos[todoIndex] = {...todos[todoIndex], task}
    res.json(todos[todoIndex]);
    }
    else {
        res.status(400).json({
            error: "todo not found",
        })
    }

}

export async function deleteTodoById (req, res, next){
    
    const {id} = req.params;
    const todoIndex = todos.findIndex(todo => todo.id == id);
    if(todoIndex !== -1) {
        todos.splice(todoIndex, id);
        res.status(204).send({
            msg: "deleted todo"
        })
    }
    else {
        res.status(404).json({
            error : "todo  not found"
        })
    }
}

export async function searchTodo (req, res, next){
    
    const {q} = req.query;
    if(!q) {
        res.status(400).json({
            error: "q is miising"
        })
    }
    const filteredTodos = todos.filter(todo =>  todo.task.toLowerCase().includes(q.toLowerCase()));
    res.json(filteredTodos);
}



