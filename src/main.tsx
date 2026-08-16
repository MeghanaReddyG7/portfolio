import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import './style.css'

function Projects() {
  return <h1>Projects</h1>
}

function About() {
  return <h1>About</h1>
}

function Contact() {
  return <h1>Contact</h1>
}

function BookVerse() {
  return <h1>BookVerse Case Study</h1>
}

function AIStudyBuddy() {
  return <h1>AI Study Buddy Case Study</h1>
}

function StudyFlow() {
  return <h1>StudyFlow Case Study</h1>
}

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