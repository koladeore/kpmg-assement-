import { expect, test } from 'vitest'
import { countPendingTasks, getCompletedTasks, getHighPriorityTasks, sortTasksByTitle, summarizeTasks } from '../src/tasks.js'

const tasks = Object.freeze([
  { id: 1, title: 'Fix login bug', status: 'completed', priority: 'high' },
  { id: 2, title: 'Build dashboard', status: 'pending', priority: 'medium' },
  { id: 3, title: 'Update API', status: 'completed', priority: 'high' },
  { id: 4, title: 'Write tests', status: 'pending', priority: 'low' }
].map(Object.freeze))

test('counts only pending tasks', () => {
  expect(countPendingTasks(tasks)).toBe(2)
  expect(countPendingTasks([])).toBe(0)
})

test('filters, summarizes and sorts immutable input', () => {
  expect(getCompletedTasks(tasks)).toEqual([tasks[0], tasks[2]])
  expect(getHighPriorityTasks(tasks)).toEqual([tasks[0], tasks[2]])
  expect(getHighPriorityTasks([tasks[1], { ...tasks[3], priority: 'high' }])).toHaveLength(1)
  expect(summarizeTasks(tasks)).toEqual({ total: 4, completed: 2, pending: 2 })
  expect(sortTasksByTitle(tasks).map(t => t.id)).toEqual([2, 1, 3, 4])
})
