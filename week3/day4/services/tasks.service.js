let tasks = [
    {id:1, title: "Write README", status: 'todo'}
];

let nextId = 2;

function getAll(){
    return tasks;
}

function getById(id){
    return tasks.find(t => t.id === id);
}

function create({title, status= 'todo'}){
    const task = {id: nextId++, title, status};
    tasks.push(task);
    return task;
}

module.exports = {getAll, getById, create};