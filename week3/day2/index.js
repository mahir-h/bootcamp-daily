import express from "express";
const app = express();

const tasks = [
    {id: 1, title: "Buy milk", status: "todo", priority: "low"},
    {id: 2, title: "Write README", status: "done", priority: "high"},
    {id: 3, title: "Fix login bug", status: "todo", priority: "high"},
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
    const {status,priority} = req.query;
    let result = tasks;
    if(status) result = result.filter(t => t.status === status);
    if(priority) result = result.filter(t => t.priority === priority);
    res.json(result);
});


app.listen(3000, () => console.log("Listening on http://localhost:3000"));



// query strings used to filter or shape a list

app.get("/tasks", (req,res) => {
    const {status,priority} = req.query;
    let result = tasks;
    if(status) result = result.filter(t => t.status === status);
    if(priority) result = result.filter(t => t.priority === priority);
    res.json(result);
});

