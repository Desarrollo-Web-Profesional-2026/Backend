import {
  getEstudiantes,
  createEstudiante,
} from '../services/estudiantes.js'

export function estudiantesRoutes(app) {
  app.get('/estudiantes', getEstudiantes)
  app.post('/estudiantes', createEstudiante)
}
