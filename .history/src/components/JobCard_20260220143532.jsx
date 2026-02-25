import { motion } from "framer-motion";
import { Building2, Calendar, Briefcase, Pencil, Trash2 } from "lucide-react";
import IconButton from "./IconButton";

const COLORS = {
  applied: "#A3CCDA",
  interview: "#F8F7BA",
  offer: "#BDE3C3",
  rejected: "#F5D2D2",
};

 function pillStyle(status){
    const hex = 
    status === "Applied" ? COLORS.applied 
  : status === "Interview" ? COLORS.interview
  : status === "Offer" ? COLORS.offer
  : COLORS.rejected;

  return {
    backgroundColor: hex,
    borderColor: "rgba(0,0,0,0.08)",
  };

 }

  export default function JobCard({job,onEdit,onDelete}){

    const statusColor = pillStyle(job.status);
    
    return (
        <motion.div
        layout 
        whileHover={{y: -2}}
        className = "rounded-2xl border border-black/10 bg-white shadow-sm p-4 md:p-3.5"
        style={{ boxShadow :"0 10px 22px rgba(0,0,0,0.06)"}}>

            <div className="flex items-start gap-3 ">
                <div className="h-11 w-11 rounded-2xl grid place-items-center border border-black/10 shrink-0"
                style={{ backgroundColor: "rgba(0,0,0,0.04)"}}>
                <Building2  className="h-5 w-5"/>
                </div>

                <div className="min-w-0  flex-1">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0"> 
                            <div className="text-base font-semibold leading-tight truncate">
                                {job.company}
                                </div>
                            <div className="text-sm text-black/60 turncate">
                                {job.role}
                                </div>
                        </div>

                        <span 
                        className="shrink-0 inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold"
                        style={statusColor}>{job.status}</span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-black/60">
                        <span className="inline-flex items-center gap-1 rounded-full border border-black/10 px-2 py-1">
                            <Calendar className="h-3.5 w-3.5" /> 
                            {job.date}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-black/10 px-2 py-1">
                            <Briefcase className="h-3.5 w-3.5" /> 
                            {job.location}
                        </span>
                    </div>

                    {job.notes ? (<p className="mt-3 text-sm text-black/70 line-clamp-3">{job.notes}</p>) : null}


                    <div className="mt-4 flex items-center justify-end gap-2">
                        <IconButton
                        title="edit"
                        onClick={()=> onEdit(job)} tone="primary">
                            <Pencil  className="h-4 w-4" />
                        </IconButton>

                        <IconButton 
                        title="Delete"
                        onClick ={()=> onDelete(job.id)} tone="danger">
                            <Trash2  className="h-4 w-4" />
                        </IconButton>
                    </div>


                </div>
            </div>

        </motion.div>
    );

  }


