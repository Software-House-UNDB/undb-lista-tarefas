'use client'

import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

type Task = {
  id: number
  title: string
  created_at: string
}

export default function Home() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(false)

  async function loadTasks() {
    const { data } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })
    setTasks(data ?? [])
  }

  async function addTask() {
    if (!task.trim()) return
    setLoading(true)
    await supabase.from('tasks').insert({ title: task })
    setTask('')
    await loadTasks()
    setLoading(false)
  }

  async function deleteTask(id: number) {
    await supabase.from('tasks').delete().eq('id', id)
    await loadTasks()
  }

  useEffect(() => {
    loadTasks()
  }, [])

  return (
    <main style={{
      maxWidth: 600,
      margin: '60px auto',
      padding: '0 20px',
      fontFamily: 'sans-serif'
    }}>
      <h1 style={{ fontSize: 28, marginBottom: 24 }}>Lista de Tarefas</h1>

      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Digite uma tarefa..."
          style={{
            flex: 1,
            padding: '10px 14px',
            fontSize: 16,
            border: '1px solid #ccc',
            borderRadius: 8
          }}
        />
        <button
          onClick={addTask}
          disabled={loading}
          style={{
            padding: '10px 20px',
            fontSize: 16,
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            cursor: 'pointer'
          }}
        >
          {loading ? '...' : 'Adicionar'}
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {tasks.map((t) => (
          <li key={t.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px 16px',
            marginBottom: 8,
            backgroundColor: '#f9fafb',
            border: '1px solid #e5e7eb',
            borderRadius: 8
          }}>
            <span>{t.title}</span>
            <button
              onClick={() => deleteTask(t.id)}
              style={{
                background: 'none',
                border: 'none',
                color: '#ef4444',
                fontSize: 18,
                cursor: 'pointer'
              }}
            >
              ✕
            </button>
          </li>
        ))}
        {tasks.length === 0 && (
          <p style={{ color: '#9ca3af', textAlign: 'center' }}>
            Nenhuma tarefa ainda. Adicione uma acima!
          </p>
        )}
      </ul>
    </main>
  )
}