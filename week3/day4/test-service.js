const s = require('./services/tasks.service');

console.log(s.create({title: 'Buy milk'}));
console.log(s.getAll());
console.log(s.update(3, {status: 'done'}));
console.log(s.remove(1));
console.log(s.remove(99));