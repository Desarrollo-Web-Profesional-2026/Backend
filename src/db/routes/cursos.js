import { createCurso, getCursos } from '../services/cursos.js'

export function postsRoutes(app) {
  app.get('/cursos', getCursos)
  app.post('/cursos', createCurso)
}
