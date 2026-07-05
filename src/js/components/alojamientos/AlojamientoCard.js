import { escapeHtml, formatCurrency, truncateText } from '../../utils/formatters.js';

export function AlojamientoCard(alojamiento) {
  return `
    <article class="card h-100 shadow-sm border-0">
      <div class="card-body d-flex flex-column">
        <h2 class="h5 card-title mb-2">${escapeHtml(alojamiento.titulo)}</h2>
        <p class="text-muted mb-1">
          <i class="bi bi-geo-alt me-1"></i>${escapeHtml(alojamiento.ciudad)}
        </p>
        <p class="fw-semibold mb-3">${formatCurrency(alojamiento.precio_noche)} / noche</p>
        <p class="card-text flex-grow-1">
          ${escapeHtml(truncateText(alojamiento.descripcion, 110))}
        </p>
        <div class="d-flex flex-wrap gap-2 mt-2">
          <a class="btn btn-outline-primary btn-sm" href="#" data-view="alojamientos/${alojamiento.id}">
            Ver detalle
          </a>
        </div>
      </div>
    </article>
  `;
}