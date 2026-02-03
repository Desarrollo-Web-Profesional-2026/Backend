import mongoose from 'mongoose'

const cursoSchema = new mongoose.Schema({
  nombre: String,
  descripcion: String,
  duracion: Number,
  nivel: String,
  activo: Boolean,
  fecha: Date,
})

export const Curso = mongoose.model('Curso', cursoSchema)