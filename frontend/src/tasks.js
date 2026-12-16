// Assignment changes each task and returns a truthy string. Compare instead.
export const getCompletedTasks = tasks => tasks.filter(task => task.status === 'completed')
export const countPendingTasks = tasks => tasks.filter(task => task.status === 'pending').length
export const getHighPriorityTasks = tasks => tasks.filter(task => task.priority === 'high')
export const sortTasksByTitle = tasks => [...tasks].sort((a, b) => a.title.localeCompare(b.title))
export const summarizeTasks = tasks => ({
  total: tasks.length,
  completed: getCompletedTasks(tasks).length,
  pending: countPendingTasks(tasks)
})
