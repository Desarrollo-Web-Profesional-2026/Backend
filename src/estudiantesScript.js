import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { Estudiante } from './db/models/estudiante.js'

dotenv.config()
await mongoose.connect(process.env.DATABASE_URL)

// AGREGAR
await Estudiante.create({
  nombre: 'Ana',
  email: 'ana@mail.com',
  edad: 22,
  carrera: 'Sistemas',
  activo: true,
  fechaIngreso: new Date(),
})

// LISTAR
console.log(await Estudiante.find())

// BUSCAR POR PARÁMETRO
console.log(await Estudiante.find({ carrera: 'Sistemas' }))

// ORDENAR
console.log(await Estudiante.find().sort({ edad: 1 }))

// MODIFICAR
await Estudiante.updateOne(
  { nombre: 'Ana' },
  { $set: { edad: 23 } }
)

// ELIMINAR
await Estudiante.deleteOne({ nombre: 'Ana' })

await mongoose.disconnect()
