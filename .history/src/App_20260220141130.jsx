import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Stats from './components/Stats'
import FilterBar from './components/FilterBar'
import JobCard from './components/JobCard'


function App() {
  const [job,SetJob] = useState([
    {
      id:
    }
  ])


  const [stats,SetStats] = useState({
    total: 24,
    Applied: 10,
    interview: 5,
    Offer:2,
  });


  return (
    <>
    <Header />
    <Stats  stats={stats}/>
    <FilterBar  />
    <JobCard 
    key={job.id}
    job={job}
    onEdit={openEdit}
    onDelete={deleteJob}

    />
   
  
    </>
  )
}

export default App
