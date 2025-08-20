import { useState } from 'react'
import './App.css'
import ExeclaLandingPage from './Components/ExeclaLandingPage'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ExeclaLandingPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
