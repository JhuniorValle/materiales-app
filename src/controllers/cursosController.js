const { Curso, Material } = require('../models');
const { Op } = require('sequelize');

exports.list = async (req, res) => {
  try {
    const cursos = await Curso.findAll({ include: [{ model: Material, as: 'materiales' }] });
    res.json(cursos);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.get = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id, { include: 'materiales' });
    if (!curso) return res.status(404).json({ error: 'Curso no encontrado' });
    res.json(curso);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.create = async (req, res) => {
  try {
    const { titulo, duracion } = req.body;
    const curso = await Curso.create({ titulo, duracion });
    res.status(201).json(curso);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.update = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ error: 'Curso no encontrado' });
    await curso.update(req.body);
    res.json(curso);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.remove = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ error: 'Curso no encontrado' });
    await curso.destroy();
    res.json({ message: 'Curso eliminado' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
