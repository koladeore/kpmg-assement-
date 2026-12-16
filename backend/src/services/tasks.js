import { pool } from '../db/pool.js'

const fields = 'taskid AS id, title, description, status, priority, createdat AS "createdAt"'

export async function list() {
  return (await pool.query(`SELECT ${fields} FROM tasks ORDER BY createdat DESC, taskid DESC`)).rows
}

async function one(sql, params) {
  const { rows } = await pool.query(sql, params)
  return rows[0]
}

export const find = id => one(`SELECT ${fields} FROM tasks WHERE taskid = $1`, [id])

export const create = ({ title, description, status, priority }) => one(
  `INSERT INTO tasks (title, description, status, priority)
   VALUES ($1, $2, $3, $4) RETURNING ${fields}`,
  [title, description, status, priority]
)

export const update = (id, task) => one(
  `UPDATE tasks SET title = COALESCE($2, title),
   description = CASE WHEN $3 THEN $4 ELSE description END,
   status = COALESCE($5, status), priority = COALESCE($6, priority)
   WHERE taskid = $1 RETURNING ${fields}`,
  [id, task.title, Object.hasOwn(task, 'description'), task.description, task.status, task.priority]
)

export const remove = id => one('DELETE FROM tasks WHERE taskid = $1 RETURNING taskid', [id])
