import { useEffect, useMemo, useState } from 'react'
import './App.css'

import Header from './components/Header'
import Stats from './components/Stats'
import FilterBar from './components/FilterBar'
import JobCard from './components/JobCard'
import JobModal from './components/JobModal'
import JobForm from './components/JobForm'



const API_BASE ="http://localhost:4000";

async function apiFetch(path, options) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {"Content-Type": "application/json" },
    ...options,
  });
  if(!res.ok) {
    const text = await res.text();
    throw new Error (text || `Request failed (${res.status})`);
  }

  //204 has no body
  if(res.status === 204) return null;
  return res.json();
}

function App() {
  const [jobs, SetJobs] = useState([
    {
      id: "1",
      company: "Stripe",
      role: "Frontend Engineer",
      status: "Interview",
      date: "2026-02-01",
      location: "Remote",
      notes: "Take-home submitted. Waiting on next round.",
    },
    {
      id: "2",
      company: "Shopify",
      role: "UI Engineer",
      status: "Applied",
      date: "2026-02-05",
      location: "Bangkok",
      notes: "Referred by a friend.",
    },
  ])

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  //modal state
  const [modalOpen,setModalOpen] = useState(false);
  const [editing,setEditing] = useState(null);

 // for saving data at browser
useEffect(() => {
  (async () => {
    try {
      const data = await apiFetch("/jobs");
      SetJobs(data);
    } catch (err) {
      console.log("Load jobs error:", err.message);
    }

  })();
},[])

  function openAdd(){
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(job) {
    setEditing(job);
    setModalOpen(true);
  }

  function deleteJob(id) {
    try {
      await apiFetch(`/jobs/${id}`, {method: "DELETE" });
      SetJobs((prev) => prev.filter((j) => j.id !== id));
    } catch (err) {
      console.log("Delete job error:", err.message);
    }
  }

  function saveJob(job){
   try{
    if(editing?.id) {
      //Edit(patch)
      const updated = await apiFetch(`/jobs${editing.id}`, {
        method: "PATCH",
        body: JSON.stringify(job),
      });
      SetJobs((prev)=> prev.map((p)=> (p.id === updated.id ? updated : p)));
    } else {
      //Add (post)
      const created = await apiFetch("jobs",{
        method: "POST",
        body: JSON.stringify(job),
      });
      SetJobs((prev) => [created,...prev]);
    }
    setModalOpen(false);
    setEditing(null);
   } catch (err) {
    console.log("Save job error:", err.message);
   }

  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobs
      .filter((j) => (statusFilter === "All" ? true : j.status === statusFilter))
      .filter((j) => {
        if (!q) return true;
        return (
          j.company.toLowerCase().includes(q) ||
          j.role.toLowerCase().includes(q) ||
          (j.location || "").toLowerCase().includes(q)
        )
      });
  }, [jobs, query, statusFilter]);


const stats = useMemo (()=> {

  const base = {
    total: jobs.length,
    Applied: 0,
    Interview: 0,
    Offer: 0,
    Rejected: 0
};
 for(const j of jobs)
  base[j.status] = (base[j.status] ?? 0) +1 ;
  return base;
},[jobs]);



  return (
    <>
      <Header onAddJob={openAdd} />
      <div className='mx-auto max-w-6xl px-4 py-6 space-y-6'>
        <Stats stats={stats} />

        <FilterBar
          query={query}
          setQuery={setQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          filteredCount={filtered.length}
          onAdd= {openAdd} />

        <section className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4'>
          {filtered.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              onEdit={openEdit}
              onDelete={deleteJob}

            />
          ))}

        </section>

        <JobModal open={modalOpen}
        title={editing ? "Edit Job" : "Add Job"}
        onClose={()=> setModalOpen(false)}>

          <JobForm  
          initial={editing}
          onCancel={()=> setModalOpen(false)}
          onSave={saveJob}/>

        </JobModal>



      </div>
    </>
  )
}

export default App
