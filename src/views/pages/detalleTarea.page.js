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

export function detalleTareaPage(tarea) {
    return layout(
        "Detalle de tarea",
        `
        <div class="card shadow-sm">
            <div class="card-header bg-primary text-white">
                Detalle de tarea
            </div>

            <div class="card-body">
                <h1 class="card-title">${tarea.titulo}</h1>

                <p>
                    <strong>Descripción:</strong> ${tarea.descripcion}
                </p>

                <p>
                    <strong>Estado:</strong>
                    <span class="badge ${obtenerBadgeEstado(tarea.estado)}">${tarea.estado}</span>
                </p>

                <p>
                    <strong>Prioridad:</strong>
                    <span class="badge ${obtenerBadgePrioridad(tarea.prioridad)}">Prioridad ${tarea.prioridad}</span>
                </p>

                <a href="/tareas" class="btn btn-secondary">
                    Volver
                </a>

                <a href="/tareas/${tarea.id}/editar" class="btn btn-warning">
                    Editar
                </a>
            </div>
        </div>
        `
    );
}