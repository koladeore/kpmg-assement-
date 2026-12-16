export function validateId(req, res, next) {
  const { id } = req.params
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) {
    return res.status(400).json({ error: 'Invalid task ID' })
  }
  req.taskId = Number(id)
  next()
}

function validText(value, max) {
  return typeof value === 'string' && !value.includes('\0') && [...value].length <= max
}

export function validateTask(req, res, next) {
  const bad = error => res.status(400).json({ error })
  const body = req.body
  const creating = req.method === 'POST'
  if (!body || Array.isArray(body) || typeof body !== 'object') return bad('Expected a JSON object')
  const allowed = ['title', 'description', 'status', 'priority']
  if (Object.keys(body).some(key => !allowed.includes(key))) return bad('Unknown task field')
  if (!creating && !Object.keys(body).length) return bad('Provide at least one field')

  const task = creating ? { status: 'pending', priority: 'medium', ...body } : { ...body }
  if (creating || 'title' in task) {
    if (!validText(task.title, 200) || !task.title.trim()) return bad('Title must be 1–200 characters')
    task.title = task.title.trim()
  }
  if (task.description != null && !validText(task.description, 500)) {
    return bad('Description must be at most 500 characters')
  }
  if ('status' in task && !['pending', 'completed'].includes(task.status)) return bad('Invalid status')
  if ('priority' in task && !['low', 'medium', 'high'].includes(task.priority)) return bad('Invalid priority')
  req.task = task
  next()
}
