const service = require('../services/tasks.service');

function list(req,res) { res.json(service.getAll());}

function getOne(req,res) {
    const task = service.getById(Number(req.params.id));
    if(!task) return res.status(404).json({error: 'Task not found'});
    res.json(task);
}

function create(req,res){
    if(!req.body.title) return res.status(400).json({error: 'title is required'});
    res.status(201).json(service.create(req.body));
}

module.exports = {list,getOne,create};

