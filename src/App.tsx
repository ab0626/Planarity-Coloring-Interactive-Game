import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import PlanarityGame from './pages/PlanarityGame'
import ColoringGame from './pages/ColoringGame'
import Theory from './pages/Theory'
import About from './pages/About'
import ResearchDashboard from './components/ResearchDashboard'
import { GameProvider } from './context/GameContext'

const App: React.FC = () => {
  return (
    <GameProvider>
      <Router>
        <div className="min-h-screen bg-background">
          <Navbar />
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="pt-16"
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/planarity" element={<PlanarityGame />} />
              <Route path="/coloring" element={<ColoringGame />} />
              <Route path="/theory" element={<Theory />} />
              <Route path="/about" element={<About />} />
              <Route path="/research" element={<ResearchDashboard />} />
            </Routes>
          </motion.main>
        </div>
      </Router>
    </GameProvider>
  )
}

export default App 