import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()
  const logout = () => {
    localStorage.removeItem('auth')
    navigate('/login', { replace: true })
  }
  return (
    <header className="header">
      <strong>Dashboard</strong>
      <button className="btn" onClick={logout}>Cerrar sesión</button>
    </header>
  )
}