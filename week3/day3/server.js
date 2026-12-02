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

app.use(express.json());
app.use(logger);

app.get("/tasks", (req,res) => {
    res.json(tasks);
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
