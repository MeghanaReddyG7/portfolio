import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Projects from './pages/Projects'
import Home from './pages/Home'
import BookVerse from './pages/BookVerse'
import AIStudyBuddy from './pages/AIStudyBuddy'
import StudyFlow from './pages/StudyFlow'
import About from './pages/About'
import Contact from './pages/Contact'

import './style.css'








function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/projects" element={<Projects />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route
          path="/case-studies/bookverse"
          element={<BookVerse />}
        />

        <Route
          path="/case-studies/ai-study-buddy"
          element={<AIStudyBuddy />}
        />

        <Route
          path="/case-studies/studyflow"
          element={<StudyFlow />}
        />
      </Routes>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('app')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)