import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Demo credentials
    if (username === 'admin' && password === '1234') {
      localStorage.setItem('auth', 'true')
      navigate('/dashboard', { replace: true })
    } else {
      setError('Credenciales inválidas. Usa admin / 1234')
    }
  }

  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', padding: 16 }}>
      <form className="card" onSubmit={handleSubmit} style={{ width: 360, display: 'grid', gap: 12 }}>
        <h1 style={{ margin: 0, textAlign: 'center' }}>Iniciar sesión</h1>
        {error && <div className="alert">{error}</div>}
        <label>
          <div style={{ marginBottom: 6 }}>Usuario</div>
          <input className="input" value={username} onChange={e => setUsername(e.target.value)} placeholder="admin" />
        </label>
        <label>
          <div style={{ marginBottom: 6 }}>Contraseña</div>
          <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="1234" />
        </label>
        <button className="btn" type="submit">Entrar</button>
        <div style={{ fontSize: 12, color: '#9ca3af', textAlign: 'center' }}>Demo: admin / 1234</div>
      </form>
    </div>
  )
}