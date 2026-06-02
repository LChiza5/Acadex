import { layout } from "../layout.js";

export function resumenPage(total, pendientes, enProgreso, completadas) {
  const contenido = `
    <div class="mb-4">
      <h1><i class="bi bi-bar-chart-fill"></i> Resumen de tareas</h1>
    </div>

    <div class="row g-4">
      <div class="col-md-3">
        <div class="card text-center shadow-sm border-secondary">
          <div class="card-body">
            <i class="bi bi-list-task display-4 text-secondary"></i>
            <p class="display-4 fw-bold">${total}</p>
            <p class="text-muted">Total</p>
          </div>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card text-center shadow-sm border-danger">
          <div class="card-body">
            <i class="bi bi-hourglass-split display-4 text-danger"></i>
            <p class="display-4 fw-bold text-danger">${pendientes}</p>
            <p class="text-muted">Pendientes</p>
          </div>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card text-center shadow-sm border-warning">
          <div class="card-body">
            <i class="bi bi-arrow-repeat display-4 text-warning"></i>
            <p class="display-4 fw-bold text-warning">${enProgreso}</p>
            <p class="text-muted">En progreso</p>
          </div>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card text-center shadow-sm border-success">
          <div class="card-body">
            <i class="bi bi-check-circle-fill display-4 text-success"></i>
            <p class="display-4 fw-bold text-success">${completadas}</p>
            <p class="text-muted">Completadas</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-4">
      <a href="/tareas" class="btn btn-secondary">
        <i class="bi bi-arrow-left"></i> Volver a tareas
      </a>
    </div>
  `;

  return layout("Resumen", contenido);
}
