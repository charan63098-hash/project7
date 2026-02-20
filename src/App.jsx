import React from 'react'
import './App.css'
import AddMarks from './AddMarks'
import MarksList from './MarksList'

export default function App() {
  return (
    <div className='app-container theme-blue'>
      <h1>Welcome To KL UNIVERSITY Portal</h1>
      <AddMarks />
      <MarksList />
      <footer>Right @ CHARAN TEJA R -- 2500031608--</footer>
    </div>
  )
}
