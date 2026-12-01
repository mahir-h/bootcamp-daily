import express from "express";
const app = express();

const projects = [
    {id: 1, name: "Home"},
    {id: 2, name: "Work"}
];

const tasks = [
    {id: 1, title: "Buy milk", status: "todo", priority: "low", projectId: 1},
    {id: 2, title: "Write README", status: "done", priority: "high", projectId: 2},
    {id: 3, title: "Fix login bug", status: "todo", priority: "high", projectId: 2},
];

// 1- basic route

app.get("/",(req, res) => {
    res.send("Taskflow API is running");
});

// 2- Return JSON

app.get("/",(req,res) => {
    res.json(tasks);
});

app.get("/health", (req,res) => {
    res.json({ok: true, time: new Date().toISOString()});
});

app.get("/tasks/:id", (req,res) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
        return res.status(400).json({error: "id must be a number"});
    }

    const task = tasks.find(t => t.id === id);
    if(!task) {
        return res.status(404).json({error:`Task ${id} not found`});
    }

    res.json(task);
});

app.get("/tasks", (req,res) => {
    const {status,priority,q,sort} = req.query;
    let result = tasks;

    if(status) result = result.filter(t => t.status === status);
    if(priority) result = result.filter(t => t.priority === priority);

    if(q){
        result = result.filter(t => 
            t.title.toLowerCase().includes(q.toLowerCase())
        );
    }

    if(sort=== "title"){
        result = [...result].sort((a,b)=> a.title.localeCompare(b.title));
    }

    res.json(result);
});

app.get("/projects/:projectId/tasks", (req,res) => {
    const projectId = Number(req.params.projectId);

    // gives error msg if projectId is not number
    if(Number.isNaN(projectId)){
        return res.status(400).json({error: "project ID must be a number"});
    }

    //gives error msg if the project doesnt exist
    const project = projects.find(p => p.id ===projectId);
    if(!project){
        return res.status(404).json({error: `Project ${projectId} not found`});
    }

    let result = tasks.filter(t => t.projectId === projectId);

    const {status} = req.query;
    if(status) result = result.filter(t => t.status === status);

    res.json(result);

});

app.listen(3000, () => console.log("Listening on http://localhost:3000"));


