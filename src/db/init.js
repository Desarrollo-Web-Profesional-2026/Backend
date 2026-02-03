import mongoose from 'mongoose'

export function initDatabase() {
  const DATABASE_URL = process.env.DATABASE_URL

  mongoose.connection.on('open', () => {
    console.log('Conectado a MongoDB')
  })

  return mongoose.connect(DATABASE_URL)
}