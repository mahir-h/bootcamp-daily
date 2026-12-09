const express = require('express');
const c = requrie('../controllers/tasks.controller');
const router = express.Router();

router.get('/',c.list);
router.get('/:id', c.getOne);
router.post('/', c.create);
router.patch('/:id',c.update);
router.delete('/:id', c.remove);

module.exports = router;