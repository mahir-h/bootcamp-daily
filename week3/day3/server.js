import express from 'express';
const app = express();

let tasks = [{ id: 1, title: 'Buy milk', status: 'todo' }];

// Exercise 1- logger

function logger(req,res,next){
    const start = Date.now();

    res.on('finish',() => {
        const ms = Date.now() - start;
        console.log(`${req.method} ${req.url} ${res.statusCode} ${ms}ms`);
    })
    next();
}

function requireTitle(req,res,next){
    const title = req.body?.title;

    if(!title || title.trim() === ""){
        return res.status(400).json({error: 'title is required'});
    }

    next();
}


app.use(express.json());
app.use(logger);


app.get("/tasks", (req,res) => {
    res.json(tasks);
});

app.post("/tasks", requireTitle , (req,res) => {
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        status: 'todo'
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.get('/tasks/:id', (req,res,next) => {
    const task = tasks.find(t => t.id === Number(req.params.id));

    if(!task){
        const err = new Error('Task not found');
        err.status = 404;
        return next(err);
    }

    res.json(task);
});

app.get("/boom", () => {
    throw new Error("Kaboom");
});

app.use((req,res) => {
    res.status(404).json({error: 'Route not found'});
});

app.use((err,req,res,next) => {
    res.status(err.status || 500).json({error: err.message});
});


app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
