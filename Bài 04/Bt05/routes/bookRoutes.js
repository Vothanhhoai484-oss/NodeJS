const express = require('express');
const router = express.Router();

const bookController = require('../controllers/bookController');

router.get('/', bookController.index);

router.get('/add', bookController.createForm);
router.post('/add', bookController.create);

router.get('/edit/:id', bookController.editForm);
router.post('/edit/:id', bookController.update);

router.post('/delete/:id', bookController.delete);

router.get('/:id', bookController.detail);

module.exports = router;