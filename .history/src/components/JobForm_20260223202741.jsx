import { useState } from "react";
import { CheckCircle2, Form } from "lucide-react";
import PrimaryButton from "./PrimaryButton";
import GhostButton from "./GhostButton";

const STATUS_ORDER = ["Applied","Interview","Offer","Rejected"];

 function clampDate(iso){
    if(!iso) return "";
    return iso.slice(0,10);
}

function makeId(){
    return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

export default function JobForm({ initial, onCancel, onSave}) {
    const [company, setCompany] = useState(initial?.company ?? "");
    const [role, setRole] = useState(initial?.role ?? "");
    const [status, setStatus] = useState(initial?.status ?? "Applied");
    const [date, setDate] = useState(clampDate(initial?.date ?? new Date().toISOString()));
    const [location, setLocation] = useState(initial?.location ?? "Remote");
    const [notes, setNotes] = useState(initial?.notes ?? "");

    const canSave = company.trim() && role.trim() && status && date ;

    function handleSubmit(e){
        e.preventDefault();
        if(!canSave) return;

        onSave({
            id: initial?.id ?? makeId(),
            company : company.trim(),
            role: role.trim(),
            status,
            date: clampDate(date),
            location: location.trim() || "Remote",
            notes: notes.tirm(),
        });
    }



    return (
        <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div>
                    <label className="text-sm font-medium text-black/70 mb-1 block">
                        Company
                    </label>
                    <input 
                    className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10" 
                    value={company}
                    onChange={(e)=> setCompany(e.target.value)}
                    placeholder="e.g Stripe"/>
                </div>
                <div>
                    <label className="text-sm font-medium text-black/70 mb-1 block">
                        Role
                    </label>
                    <input 
                    className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                    value={role}
                    onChange={(e)=> setRole(e.target.value)}
                    placeholder="e.g Frontend Engineer"/>
                </div>
            </div>

                   {/* Status + Date + Location */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="text-sm font-medium text-black/70 mb-1 block"> Status</label>
                    <select className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                    value={status}
                    onChange={(e)=> setStatus(e.target.value)}
                    >
                        {STATUS_ORDER.map((s)=> (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="text-sm font-medium text-black/70 mb-1 block">
                        Date
                    </label>
                    <input 
                     className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                     value={date} 
                     type="date"
                     onChange={(e) => setDate(e.target.value)}
                     />

                </div>

                <div>
                    <label className="text-sm font-medium text-black/70 mb-1 block">
                        Location
                    </label>
                    <input 
                     className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                     value={location}
                     onChange={(e)=> setLocation(e.target.value)}
                     placeholder="Remote"/>
                </div>
            </div>

            <div>
                <label className="text-sm font-medium text-black/70 mb-1 block">
                Notes (optional)</label>
                <textarea  
                className="w-full rounded-xl border border-black/10 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/10"
                value={notes}
                onChange={(e)=> setNotes(e.target.value)}
                placeholder="Add quick details: next steps, links, recruiter..." />
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end">
                <GhostButton type="button" 
                onClick={onCancel}>
                    Cancel
                    </GhostButton>

                <PrimaryButton 
                type="submit"
                disabled={!canSave}
                className={!canSave ? "opacity-60" : ""}

                ><CheckCircle2 className="h-4 w-4" /> Save Job</PrimaryButton>
            </div>

        </form>
    )
}