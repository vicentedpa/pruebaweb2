let tareas = [
    {
        id: 1,
        descripcion: 'Aprender Node.js y Express',
        completada: false
    },
    {
        id: 2,
        descripcion: 'Integrar backend con maqueta',
        completada: false
    },
    {
        id: 3,
        descripcion: 'Probar endpoints con Postman',
        completada: true
    }
];

let nextId = 4;

// GET
function obtenerTareas(req, res) {

    res.status(200).json({
        ok: true,
        total: tareas.length,
        datos: tareas
    });
}

// POST
function crearTarea(req, res) {

    const { descripcion } = req.body;

    const nuevaTarea = {
        id: nextId++,
        descripcion: descripcion.trim(),
        completada: false
    };

    tareas.push(nuevaTarea);

    res.status(201).json({
        ok: true,
        mensaje: 'Tarea creada correctamente',
        datos: nuevaTarea
    });
}

// PUT
function completarTarea(req, res) {

    const id = parseInt(req.params.id);

    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({
            ok: false,
            mensaje: 'Tarea no encontrada'
        });
    }

    tarea.completada = true;

    res.status(200).json({
        ok: true,
        mensaje: 'Tarea completada',
        datos: tarea
    });
}

// DELETE
function eliminarTarea(req, res) {

    const id = parseInt(req.params.id);

    const indice = tareas.findIndex(t => t.id === id);

    if (indice === -1) {
        return res.status(404).json({
            ok: false,
            mensaje: 'Tarea no encontrada'
        });
    }

    const tareaEliminada = tareas[indice];

    tareas.splice(indice, 1);

    res.status(200).json({
        ok: true,
        mensaje: 'Tarea eliminada',
        datos: tareaEliminada
    });
}

module.exports = {
    obtenerTareas,
    crearTarea,
    completarTarea,
    eliminarTarea
};