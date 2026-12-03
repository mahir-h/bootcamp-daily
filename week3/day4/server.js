import express from 'express';

const app = express();
app.use(express.json());  //allows to read req.body

let tasks = [
    {id: 1, title: 'Buy milk', status: 'todo'},
    {id: 2, title: 'Write README', status: 'done'},
];

let nextId = 3;
const allowed = ['todo','doing','done'];


// method to read all (tasks or status criteria)
app.get("/tasks", (req,res) => {
    const {status} = req.query;
    const result = status? tasks.filter(t => t.status === status) : tasks;
    res.json(result);
});

// read one item
app.get("/tasks/:id", (req, res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));
    if(!task) return res.status(404).json({error: 'Task not found'});
    res.json(task);
});

// create a new task
app.post("/tasks", (req,res) => {
    const {title, status} = req.body;

    if(!title) return res.status(400).json({error: 'title is required'});
    if(status && !allowed.includes(status)) {
        return res.status(400).json({error: 'status must be todo,doing or done'});
    }
    
    const task = {id: nextId++, title, status: status || 'todo'};
    tasks.push(task);
    res.status(201).json(task);
});

// update/replace an exisitng task
app.put("/tasks/:id", (req,res) => {
    const task = tasks.find( t => t.id === Number(req.params.id));
    if(!task) return res.status(404).json({error: 'Task not found'});
    const {title, status} = req.body;
    if(!title || !status) return res.status(400).json({error: 'Title and status is required'});
    task.title = title;
    task.status = status;
    res.json(task);
});

// delete a task
app.delete("/tasks/:id", (req,res) => {
    const index = tasks.findIndex(t => t.id === Number(req.params.id));
    if (index === -1) return res.status(404).json({error: 'Task not found'});
    tasks.splice(index, 1);
    res.status(204).end();
});

// exercise 3- to add a patch
app.patch("/tasks/:id", (req,res) => {
    const task = tasks.find(t => t.id === Number(req.params.id));
    if(!task) return res.status(404).json({error: 'Task not found'});
    const {title,status} = req.body;

    if(status !== undefined && !allowed.includes(status)) {
        return res.status(400).json({error: 'status must be todo,doing or done'});
    }

    if(title !== undefined) task.title= title;
    if(status !== undefined) task.status = status;


    res.json(task);
});

// error handling
app.use((err,req,res,next) => {
    console.error(err);
    res.status(500).json({error: 'Something went wrong'});
});

app.listen(3000,() =>
    console.log('API on http://localhost:3000')
);