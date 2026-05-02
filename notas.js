const fs = require('fs')

const args = process.argv.slice(2)
const comando = args[0]
const contenido = args[1]


// agregar nota
function agregar() {
    if (!fs.existsSync('notas.json')) {
        fs.writeFileSync('notas.json', '[]')
    }
    try {
        const contenidoArchivo = fs.readFileSync('notas.json', 'utf-8')
        const notas = contenidoArchivo.length > 0 ? JSON.parse(contenidoArchivo) : []
        const id = notas.length + 1
        const fecha = new Date().toLocaleString()
        const nuevaNota = {
            id,
            texto: contenido,
            fecha
        }
        fs.writeFileSync('notas.json', JSON.stringify([...notas, nuevaNota]))
        console.log('Nota agregada correctamente')
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.error('El archivo notas.json no existe. Creando uno nuevo...')
            fs.writeFileSync('notas.json', '[]')
            agregar() // Intentar agregar la nota nuevamente después de crear el archivo
        } else {
            console.error('Error al agregar la nota:', error)
        }
    }

}

function listar() {
    try {
        const contenidoArchivo = fs.readFileSync('notas.json', 'utf-8')
        const notas = JSON.parse(contenidoArchivo)
        if (notas.length === 0) {
            console.log('No hay notas para mostrar.')
            return
        }
        notas.forEach(nota => {
            console.log(`ID [${nota.id}] ${nota.texto} - Fecha: ${nota.fecha}`)
        }
        )
    } catch (error) {
        if (error.code === 'ENOENT') {
            console.error('El archivo notas.json no existe. Creando uno nuevo...')
            fs.writeFileSync('notas.json', '[]')
        }
    }
}

function eliminar(id){
    try {
        const contenidoArchivo = fs.readFileSync('notas.json', 'utf-8')
        const notas = JSON.parse(contenidoArchivo)
        const idEliminar = parseInt(id)
        const notasActualizadas = notas.filter(nota => nota.id !== idEliminar)
        if (notas.length === notasActualizadas.length) {
            console.log(`No se encontró una nota con ID ${idEliminar}.`)
            return
        }
        fs.writeFileSync('notas.json', JSON.stringify(notasActualizadas))
        console.log('Nota eliminada correctamente')
    } catch (error) {
        console.error('Error al eliminar la nota:', error)
    }
}

function buscar(texto){
    try {
        const contenidoArchivo = fs.readFileSync('notas.json', 'utf-8')
        const notas = JSON.parse(contenidoArchivo)
        const notasEncontradas = notas.filter(nota => nota.texto.includes(texto))
        if (notasEncontradas.length === 0) {
            console.log(`No se encontraron notas con el texto "${texto}".`)
            return
        }
        notasEncontradas.forEach(nota => {
            console.log(`ID [${nota.id}] ${nota.texto} - Fecha: ${nota.fecha}`)
        })
    } catch (error) {
        console.error('Error al buscar las notas:', error)
    }
}
if (comando === 'agregar') {
    agregar()
}
else if (comando === 'listar') {
    listar()
}
else if (comando === 'eliminar') {
    eliminar(args[1])
}
else if (comando === 'buscar') {
    buscar(args[1])
}