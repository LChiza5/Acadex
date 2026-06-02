import { layout } from "../layout.js";

function obtenerBadgeEstado(estado) {
    if (estado === "pendiente") return "bg-danger";
    if (estado === "en progreso") return "bg-warning text-dark";
    if (estado === "completada") return "bg-success";
    return "bg-secondary";
}

function obtenerBadgePrioridad(prioridad) {
    if (prioridad === "alta") return "bg-danger";
    if (prioridad === "media") return "bg-warning text-dark";
    if (prioridad === "baja") return "bg-success";
    return "bg-secondary";
}

function obtenerClaseItem(estado) {
    if (estado === "pendiente") return "list-group-item-danger";
    if (estado === "en progreso") return "list-group-item-warning";
    if (estado === "completada") return "list-group-item-success";
    return "";
}

export function tareasPage(tareas, mensaje = "") {
    let contenido = `
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h1>Lista de tareas</h1>
            <a href="/tareas/nueva" class="btn btn-primary"><i class="bi bi-plus-circle"></i> Nueva tarea</a>
        </div>
    `;

    if (mensaje === "creada") {
        contenido += `
        <div class="alert alert-success alert-dismissible" role="alert">
            ✅ Tarea creada correctamente.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
        `;
    } else if (mensaje === "actualizada") {
        contenido += `
        <div class="alert alert-success alert-dismissible" role="alert">
            ✅ Tarea actualizada correctamente.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
        `;
    } else if (mensaje === "eliminada") {
        contenido += `
        <div class="alert alert-warning alert-dismissible" role="alert">
            🗑️ Tarea eliminada.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
        `;
    }

    contenido += `
        <div class="card mb-4 shadow-sm">
            <div class="card-body">
                <form method="GET" action="/tareas" class="row g-3 align-items-end">
                    <div class="col-md-8">
                        <label class="form-label">Filtrar por estado</label>
                        <select name="estado" class="form-select">
                            <option value="">Todas</option>
                            <option value="pendiente">Pendiente</option>
                            <option value="en progreso">En progreso</option>
                            <option value="completada">Completada</option>
                        </select>
                    </div>

                    <div class="col-md-4">
                        <button type="submit" class="btn btn-outline-primary w-100">
                            Filtrar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;

    if (tareas.length === 0) {
        contenido += `
            <div class="alert alert-info">
                No hay tareas registradas.
            </div>
        `;
    } else {
        contenido += `<ul class="list-group">`;

        tareas.forEach(tarea => {
            contenido += `
            <li class="list-group-item ${obtenerClaseItem(tarea.estado)}">
                <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
                    <div>
                        <h6 class="mb-1">${tarea.titulo}</h6>
                        <p class="mb-2 small">${tarea.descripcion}</p>
                        <span class="badge ${obtenerBadgeEstado(tarea.estado)} me-1">${tarea.estado}</span>
                        <span class="badge ${obtenerBadgePrioridad(tarea.prioridad)}">Prioridad ${tarea.prioridad}</span>
                    </div>
                    <div class="d-flex gap-1 align-items-center flex-wrap">
                        <a href="/tareas/${tarea.id}" class="btn btn-sm btn-primary">
                            <i class="bi bi-eye"></i> Ver
                        </a>
                        <a href="/tareas/${tarea.id}/editar" class="btn btn-sm btn-warning">
                            <i class="bi bi-pencil"></i> Editar
                        </a>
                        <form action="/tareas/${tarea.id}/eliminar" method="POST" class="d-inline">
                            <button type="submit" class="btn btn-sm btn-danger">
                                <i class="bi bi-trash"></i> Eliminar
                            </button>
                        </form>
                    </div>
                </div>
            </li>
            `;
        });

        contenido += `</ul>`;
    }

    return layout("Tareas", contenido);
}