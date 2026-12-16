import * as tasks from '../services/tasks.js'

function respond(res, task, code = 200) {
  if (!task) return res.status(404).json({ error: 'Task not found' })
  if (code === 204) return res.status(204).end()
  res.status(code).json(task)
}

export async function list(req, res) {
  res.json(await tasks.list())
}

export async function get(req, res) {
  respond(res, await tasks.find(req.taskId))
}

export async function create(req, res) {
  respond(res, await tasks.create(req.task), 201)
}

export async function update(req, res) {
  respond(res, await tasks.update(req.taskId, req.task))
}

export async function remove(req, res) {
  respond(res, await tasks.remove(req.taskId), 204)
}
