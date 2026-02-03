import { Estudiante } from '../models/estudiante.js'

// LISTAR
export async function getEstudiantes(req, res) {
  const estudiantes = await Estudiante.find()
  res.json(estudiantes)
}

// CREAR
export async function createEstudiante(req, res) {
  const estudiante = new Estudiante(req.body)
  await estudiante.save()
  res.status(201).json(estudiante)
}
