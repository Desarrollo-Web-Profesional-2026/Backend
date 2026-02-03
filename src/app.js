import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import { postsRoutes } from './db/routes/cursos.js'
import { estudiantesRoutes } from './db/routes/estudiantes.js'


const app = express()

app.use(cors())
app.use(bodyParser.json())

postsRoutes(app)
estudiantesRoutes(app)


app.get('/', (req, res) => {
  res.send('Hola desde Express!')
})

export { app }
