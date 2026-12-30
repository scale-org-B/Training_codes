import './App.css'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'

import Dashboard from './Components/Dashboard'
import { BankProvider } from './Components/BankContext'

import AccountsPage from './pages/AccountsPage'
import About from './pages/About'


function App() {
  return (
    <BankProvider>

      <BrowserRouter>

        <nav className="navbar">

          <h2>Banking App</h2>

          <div className="nav-links">

            <Link to="/">
              Home
            </Link>

            <Link to="/accounts">
              Accounts
            </Link>

            <Link to="/about">
              About
            </Link>

          </div>

        </nav>


        <Routes>

          {/* Home / Dashboard */}
          <Route
            path="/"
            element={<Dashboard />}
          />

          {/* Accounts */}
          <Route
            path="/accounts"
            element={<AccountsPage />}
          />

          {/* About */}
          <Route
            path="/about"
            element={<About />}
          />

        </Routes>

      </BrowserRouter>

    </BankProvider>
  )
}

export default App