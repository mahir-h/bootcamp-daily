let tasks = [
    {id:1, title: "Write README", status: 'todo'},
    {id:2, title: "Setup Express", status: 'done'},
];

let nextId = 3;

function getAll({status} = {}){
    if(!status) return tasks;

    return tasks.filter(t => t.status === status);
}

function getById(id){
    return tasks.find(t => t.id === id);
}

function create({title, status= 'todo'}){
    const task = {id: nextId++, title, status};
    tasks.push(task);
    return task;
}

function update(id,changes){
    const task = tasks.find(t => t.id === id);
    if(!task) return null;

    if(changes.title !== undefined) task.title = changes.title;
    if(changes.status !== undefined) task.status = changes.status;

    return task;
}

function remove(id){
    const index = tasks.findIndex(t => t.id === id);
    if(index === -1) return null;

    const [deleted] = tasks.splice(index,1);
    return deleted;
}

module.exports = {getAll, getById, create, update, remove};