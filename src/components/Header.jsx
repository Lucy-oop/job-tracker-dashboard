import { Briefcase, Plus } from 'lucide-react'
import PrimaryButton from './PrimaryButton'
import React from 'react'


export default function Header({ onAddJob }){
    return (

        <header className={`bg-amber-500 top-0 z-40 text-white justify-center sticky border-b border-white/10`}>
            <div className={`mx-auto flex justify-between gap-3 items-center px-4 py-4 max-w-6xl`}>

                {/* logo & title */}
                <div className={`flex items-center gap-3 min-w-0`}>
                    <div className={`h-10 w-10 rounded-2xl bg-white/10 border border-white grid place-items-center`}>
                        <Briefcase className={`h-5 w-5`}/>
                    </div>
                    <div className={`min-w-0`}>
                        <h1 className={`text-base sm:text-lg tracking-tight font-semibold truncate`}>Job Tracker DashBoard</h1>
                        <p className={`text-xs sm:text-sm text-white/70 truncate`}> React + Tailwind • CRUD • Filters • Responsive</p>
                    </div>
                </div>

                {/* plus button */}
                <div className={`hidden sm:flex items-center gap-2`}>
                   <PrimaryButton onClick={onAddJob} >
                    <Plus className={`h-4 w-4`}/> Add Job
                   </PrimaryButton>
                </div>


            </div>


        </header>
    )
}

