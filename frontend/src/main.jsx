import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { api, store } from './api'
import { summarizeTasks } from './tasks'
import './style.css'

function TaskForm({ onCreated }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [create, { isLoading, error }] = api.useCreateMutation()

  async function submit(event) {
    event.preventDefault()
    const result = await create({ title: title.trim(), description: description.trim() || null, priority })
    if (result.error) return
    setTitle('')
    setDescription('')
    setPriority('medium')
    onCreated()
  }

  return <form onSubmit={submit}>
    <h2>New task</h2>
    <fieldset disabled={isLoading}>
      <label>Title
        <input required maxLength={200} placeholder="What needs doing?" value={title}
          onChange={e => setTitle(e.target.value)} />
      </label>
      <label>Description <small>(optional)</small>
        <textarea maxLength={500} rows={4} placeholder="Add details…" value={description}
          onChange={e => setDescription(e.target.value)} />
      </label>
      <label>Priority
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
      <button className="primary" disabled={!title.trim()}>{isLoading ? 'Adding…' : '＋  Add task'}</button>
    </fieldset>
    {error && <p role="alert">{error.data?.error || 'Could not add task.'}</p>}
  </form>
}

function TaskRow({ task }) {
  const [update, editing] = api.useUpdateMutation()
  const [remove, deleting] = api.useRemoveMutation()
  const done = task.status === 'completed'
  const busy = editing.isLoading || deleting.isLoading
  const error = editing.error || deleting.error

  function toggle() {
    deleting.reset()
    update({ id: task.id, status: done ? 'pending' : 'completed' })
  }

  function discard() {
    if (!window.confirm('Delete “' + task.title + '”?')) return
    editing.reset()
    remove(task.id)
  }

  return <li>
    <button className={'check ' + task.status} disabled={busy} onClick={toggle}
      aria-label={(done ? 'Reopen ' : 'Complete ') + task.title}>{done && '✓'}</button>
    <div className="details">
      <strong className={task.status}>{task.title}</strong>
      {task.description && <p>{task.description}</p>}
      <div className="meta"><span className={task.priority}>{task.priority}</span>{task.status}</div>
      {error && <p role="alert">{error.data?.error || 'Change failed. Try again.'}</p>}
    </div>
    <button className="delete" aria-label={'Delete ' + task.title} disabled={busy} onClick={discard}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>
      </svg>
    </button>
  </li>
}

function App() {
  const { data: tasks = [], isLoading, isFetching, isError, refetch } = api.useTasksQuery()
  const [filter, setFilter] = useState('all')
  const { total, pending, completed } = summarizeTasks(tasks)
  const percent = total ? Math.round(100 * completed / total) : 0
  const visible = tasks.filter(t => filter === 'all' || t.status === filter)

  useEffect(() => {
    document.title = isLoading || isError ? 'Taskboard' : pending + ' pending · Taskboard'
  }, [pending, isLoading, isError])

  return <main>
    <header><b>✓</b> Taskboard</header>
    <section className="banner">
      <div><h1>My tasks</h1>
        <div>{isLoading ? 'Loading…' : isError ? 'Unable to refresh' : completed + ' of ' + total + ' tasks completed'}</div>
      </div>
      <div className="ring" style={{ '--progress': percent + '%' }}><b>{isError || isLoading ? '–' : percent + '%'}</b></div>
    </section>
    <div className="layout">
      <TaskForm onCreated={() => setFilter('all')} />
      <section className="list" aria-label="Tasks" aria-busy={isFetching}>
        <nav>{Object.entries({ all: total, pending, completed }).map(([name, count]) =>
          <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
            {name} <small>{count}</small>
          </button>)}</nav>
        {isError && <p role="alert">Unable to load tasks. <button onClick={refetch}>Retry</button></p>}
        {isLoading ? <p>Loading tasks…</p> : visible.length ?
          <ul>{visible.map(task => <TaskRow key={task.id} task={task} />)}</ul> :
          !isError && <p>{total ? 'No ' + filter + ' tasks.' : 'Add your first task to get started.'}</p>}
      </section>
    </div>
  </main>
}

createRoot(document.getElementById('root')).render(<Provider store={store}><App /></Provider>)
