// src/controllers/materialesController.js
const fs = require('fs');
const path = require('path');
const { Material, Curso } = require('../models');

// 🟢 Listar todos los materiales
exports.list = async (req, res) => {
  try {
    const materiales = await Material.findAll({
      include: [{ model: Curso, as: 'curso' }],
      order: [['id_material', 'DESC']]
    });
    res.json(materiales);
  } catch (err) {
    console.error('❌ Error al listar materiales:', err);
    res.status(500).json({ error: 'Error al listar materiales' });
  }
};

// 🟢 Obtener un material por ID
exports.get = async (req, res) => {
  try {
    const mat = await Material.findByPk(req.params.id, { include: 'curso' });
    if (!mat) return res.status(404).json({ error: 'Material no encontrado' });
    res.json(mat);
  } catch (err) {
    console.error('❌ Error al obtener material:', err);
    res.status(500).json({ error: 'Error al obtener material' });
  }
};

// 🟢 Crear nuevo material
exports.create = async (req, res) => {
  try {
    const { nombre, tipo, id_curso } = req.body;
    const archivo_img = req.file ? req.file.filename : null;

    // Validar campos básicos
    if (!nombre || !tipo)
      return res.status(400).json({ error: 'Faltan campos obligatorios' });

    // Validar existencia del curso si se indica
    if (id_curso) {
      const curso = await Curso.findByPk(id_curso);
      if (!curso) return res.status(400).json({ error: 'El curso no existe' });
    }

    const nuevoMaterial = await Material.create({
      nombre,
      tipo,
      archivo_img,
      id_curso: id_curso || null
    });

    res.status(201).json({
      message: '✅ Material creado correctamente',
      material: nuevoMaterial
    });
  } catch (err) {
    console.error('❌ Error al crear material:', err);
    res.status(500).json({ error: 'Error al crear material' });
  }
};

// 🟡 Actualizar material existente
exports.update = async (req, res) => {
  try {
    const material = await Material.findByPk(req.params.id);
    if (!material) return res.status(404).json({ error: 'Material no encontrado' });

    // Si hay nueva imagen, borrar la anterior
    if (req.file) {
      if (material.archivo_img) {
        const oldPath = path.join(__dirname, '../../uploads', material.archivo_img);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      material.archivo_img = req.file.filename;
    }

    await material.update({
      nombre: req.body.nombre || material.nombre,
      tipo: req.body.tipo || material.tipo,
      id_curso: req.body.id_curso || material.id_curso,
      archivo_img: material.archivo_img
    });

    res.json({ message: '✅ Material actualizado correctamente', material });
  } catch (err) {
    console.error('❌ Error al actualizar material:', err);
    res.status(500).json({ error: 'Error al actualizar material' });
  }
};

// 🔴 Eliminar material
exports.remove = async (req, res) => {
  try {
    const material = await Material.findByPk(req.params.id);
    if (!material) return res.status(404).json({ error: 'Material no encontrado' });

    // Eliminar imagen si existe
    if (material.archivo_img) {
      const filePath = path.join(__dirname, '../../uploads', material.archivo_img);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await material.destroy();
    res.json({ message: '🗑️ Material eliminado correctamente' });
  } catch (err) {
    console.error('❌ Error al eliminar material:', err);
    res.status(500).json({ error: 'Error al eliminar material' });
  }
};
