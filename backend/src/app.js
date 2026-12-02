import express from 'express'
import cors from 'cors'
import healthRouter from './routes/health.routes.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use('/api/health', healthRouter)

app.use((error, _request, response, _next) => {
  console.error(error)
  response.status(500).json({ message: 'An unexpected server error occurred.' })
})

export default app
