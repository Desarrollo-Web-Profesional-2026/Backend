import mongoose from 'mongoose'

const estudianteSchema = new mongoose.Schema({
  nombre: String,
  email: String,
  edad: Number,
  carrera: String,
  activo: Boolean,
  fechaIngreso: Date,
})

export const Estudiante = mongoose.model('Estudiante', estudianteSchema)
