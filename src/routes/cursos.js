// src/routes/api/cursos.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/cursosController');
const { cursoRules } = require('../middlewares/validators');


// endpoints
router.get('/', ctrl.list);
router.get('/:id', ctrl.get);
router.post('/', cursoRules, ctrl.create);
router.put('/:id', cursoRules, ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
