import { Link, Outlet } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <div className="min-h-screen text-slate-900 flex flex-col">
      <header>
        <div className="mx-auto max-w-6xl px-4 py-3">
          <Link to="/" className="text-2xl font-bold" aria-label="Go to home">Pokémon</Link>
        </div>
      </header>
      <main className="mx-auto max-w-6xl w-full px-4 py-4 md:py-6">
        <Outlet />
      </main>
    </div>
  )
}

export default App
