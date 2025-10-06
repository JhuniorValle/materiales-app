const API_URL = '/api/materiales';

async function cargarMateriales() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Error al obtener materiales');
    const data = await res.json();

    const contenedor = document.getElementById('contenedor');
    contenedor.innerHTML = '';

    if (!data || data.length === 0) {
      contenedor.innerHTML = `
        <div class="text-center text-muted mt-4">
          <h5>No hay materiales registrados aún.</h5>
        </div>
      `;
      return;
    }

    data.forEach(m => {
      const card = document.createElement('div');
      card.className = 'col-md-4';
      card.innerHTML = `
        <div class="card shadow-sm h-100 border-0 rounded-4">
          ${m.archivo_img
            ? `<img src="/uploads/${m.archivo_img}" class="card-img-top" alt="${m.nombre}" style="height:200px;object-fit:cover;border-top-left-radius:1rem;border-top-right-radius:1rem;">`
            : '<div class="bg-secondary text-white text-center py-5 rounded-top">Sin imagen</div>'}
          <div class="card-body">
            <h5 class="card-title">${m.nombre}</h5>
            <p class="card-text mb-2">
              <strong>Tipo:</strong> ${m.tipo}<br>
              <strong>Curso:</strong> ${m.curso?.titulo || 'N/A'}<br>
              <strong>Duración:</strong> ${m.curso?.duracion || 'N/A'}
            </p>
          </div>
        </div>
      `;
      contenedor.appendChild(card);
    });

  } catch (error) {
    console.error('Error al cargar materiales:', error);
    alert('⚠️ Error al cargar materiales desde el servidor.');
  }
}

document.addEventListener('DOMContentLoaded', cargarMateriales);
