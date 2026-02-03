import { Curso } from '../models/cursos.js'

export async function getCursos(req, res) {
  const cursos = await Curso.find()
  res.json(cursos)
}

export async function createCurso(req, res) {
  const curso = new Curso(req.body)
  await curso.save()
  res.status(201).json(curso)
}
