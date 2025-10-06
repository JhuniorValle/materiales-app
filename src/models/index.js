const Curso = require('./curso');
const Material = require('./material');

// asociaciones
Curso.hasMany(Material, { foreignKey: 'id_curso', as: 'materiales' });
Material.belongsTo(Curso, { foreignKey: 'id_curso', as: 'curso' });

module.exports = { Curso, Material };
