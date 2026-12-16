import { afterAll, expect, test } from 'vitest'
import request from 'supertest'
import { app } from '../src/app.js'
import { pool } from '../src/db/pool.js'

const api = request(app)
const path = '/api/tasks'
afterAll(() => pool.end())

test('rejects a missing title', async () => {
  await api.post(path).send({ priority: 'high' }).expect(400, { error: 'Title must be 1–200 characters' })
})

test('rejects malformed JSON, invalid fields and invalid IDs', async () => {
  await api.post(path).type('json').send('{').expect(400)
  for (const body of [{ title: '  ' }, { title: 123 }, { title: 'x', priority: 'urgent' }]) {
    await api.post(path).send(body).expect(400)
  }
  await api.put(path + '/1').send({ status: 'done' }).expect(400)
  await api.get(path + '/abc').expect(400)
})

test.skipIf(!process.env.DATABASE_URL)('PostgreSQL task lifecycle', async () => {
  const title = "Review team's notes"
  const { body } = await api.post(path).send({ title, description: 'First draft' }).expect(201)
  const url = path + '/' + body.id
  try {
    expect(body).toMatchObject({ title, status: 'pending', priority: 'medium', createdAt: expect.any(String) })
    await api.get(url).expect(200, body)
    expect((await api.get(path).expect(200)).body).toContainEqual(body)
    await api.put(url).send({ status: 'completed' }).expect(200, { ...body, status: 'completed' })
  } finally {
    await api.delete(url).expect(204)
  }
  await api.get(url).expect(404, { error: 'Task not found' })
  await api.delete(url).expect(404)
  await api.put(url).send({ title }).expect(404)
})
