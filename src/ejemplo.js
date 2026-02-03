import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { Curso } from './db/models/cursos.js'

dotenv.config()

async function crearCurso() {
  try {
    // Conexión a MongoDB
    await mongoose.connect(process.env.DATABASE_URL)
    console.log('Conectado a MongoDB')

    // Crear curso de ejemplo
    const nuevoCurso = new Curso({
      nombre: 'Backend con Node.js',
      descripcion: 'Curso introductorio a backend con Node y Express',
      duracion: 40,
      nivel: 'Intermedio',
      activo: true,
      fecha: new Date(),
    })

    // Guardar en la BD
    await nuevoCurso.save()
    console.log('Curso creado correctamente:', nuevoCurso)

  } catch (error) {
    console.error('Error al crear el curso:', error)
  } finally {
    // Cerrar conexión
    await mongoose.disconnect()
    console.log('Conexión cerrada')
  }
}

crearCurso()
