import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Stats from './components/Stats'


function App() {
  const [stats,SetStats] = useState({
    total: 24,
    Applied: 15,
    interview: 12,
  })


  return (
    <>
    <Header />
   
  
    </>
  )
}

export default App
