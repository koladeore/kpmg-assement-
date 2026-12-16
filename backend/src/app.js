import express from 'express'
import { router } from './routes/tasks.js'

export const app = express()
app.use('/api/tasks', express.json(), router)
app.use(express.static('frontend/dist'))
app.use((req, res) => res.status(404).json({ error: 'Route not found' }))
app.use((err, req, res, next) => {
  if (err.status >= 400 && err.status < 500) {
    return res.status(400).json({ error: 'Invalid request body or URL' })
  }
  console.error('Request failed', err.code ?? err.name)
  res.status(500).json({ error: 'Internal server error' })
})
