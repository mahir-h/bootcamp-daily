const express = require('express');
const c = requrie('../controllers/tasks.controller');
const router = express.Router();

router.get('/',c.list);
router.get('/:id', c.getOne);
router.post('/', c.create);

module.exports = router;