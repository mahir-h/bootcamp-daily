const service = require('../services/tasks.service');

function list(req,res) { res.json(service.getAll(req.query));}

function getOne(req,res) {
    const task = service.getById(Number(req.params.id));
    if(!task) return res.status(404).json({error: 'Task not found'});
    res.json(task);
}

function create(req,res){
    if(!req.body.title) return res.status(400).json({error: 'title is required'});

    const task = service.create(req.body);
    res.status(201).json(task);
}

function update(req,res){
    const task = service.update(Number(req.params.id), req.body);
    if(!task) return res.status(404).json({error: 'Task not found'});
    res.json(task);
}

function remove(req,res){
    const deleted = service.remove(Number(req.params.id));
    if(!deleted) return res.status(404).json({error: 'Task not found'});
    res.status(204).end(); 
}

module.exports = {list,getOne,create,update,remove};

