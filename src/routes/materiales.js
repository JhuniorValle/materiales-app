const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/materialesController');
const upload = require('../middlewares/upload');
const { materialRules } = require('../middlewares/validators');

// Listar materiales
router.get('/', ctrl.list);

// Obtener uno por ID
router.get('/:id', ctrl.get);

// Crear material (con imagen)
router.post('/', upload.single('archivo_img'), materialRules, ctrl.create);

// Actualizar material
router.put('/:id', upload.single('archivo_img'), materialRules, ctrl.update);

// Eliminar material
router.delete('/:id', ctrl.remove);

module.exports = router;
