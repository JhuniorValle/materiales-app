// src/middlewares/validators.js
const { validationResult, check } = require('express-validator');

const validarCampos = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

const cursoRules = [
  check('titulo').notEmpty().withMessage('titulo es obligatorio'),
  check('duracion').optional().isString(),
  validarCampos
];

const materialRules = [
  check('nombre').notEmpty().withMessage('nombre es obligatorio'),
  check('tipo').optional().isString(),
  check('id_curso').optional().isInt().withMessage('id_curso debe ser entero'),
  validarCampos
];

module.exports = { cursoRules, materialRules };
