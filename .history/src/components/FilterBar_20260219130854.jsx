import { Search, Plus } from "lucide-react";
import PrimaryButton from "./PrimaryButton";

const COLORS = {
    applied: "#A3CCDA",
    interview: "#F8F7BA",
    offer: "#BDE3C3",
    rejected: "#F5D2D2",
};
const STATUS_ORDER = ["Applied", "Interview", "Offer", "Rejected"];

export default function FilterBar({
    query,
    setQuery,
    statusFilter,
    setStatusFilter,
    filteredCount,
    onAdd,
}) {
    return (
        <section className="rounded-3xl border border-black/10 p-4 md:p-5"
        style={{ boxShadow: " 0 10px 22px rgba(0,0,0,0.06)"}}>
            <div className="flex felx-col md:flex-row gap-3 md:justify-between">
                <div className="flex flex-col sm:flex-row gap-3 flex-1">

                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-black/50" />
                        <input
                            value={query}
                            placeholder="Search company,role,or location..."
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 pl-9 text-sm outline-none focus:ring2 focus:ring-black/10 focus:border-black/20"
                        />
                    </div>

                    <div className=" min-w-[160px]">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full rounded-xl border border-black/10 bg-white px-3 py-2 pl-9 text-sm outline-none focus:ring2 focus:ring-black/10 focus:border-black/20" >
                            <option value="All">All Statuses</option>
                            {STATUS_ORDER.map((s) => (
                                <option key={s} value={s}>{s}</option>
                            ))}

                        </select>
                    </div>

                </div>

                <div className="flex items-center justify-between gap-2 ">
                    <div className="text-sm text-black/60 ">
                        Showing {""} 
                        <span className="font-semibold text-black">{filteredCount}</span> 
                        {""} Jobs</div>

                    <div className="sm:hidden">
                        <PrimaryButton onClick={onAdd}>
                            <Plus className="h-4 w-4" />
                            Add
                        </PrimaryButton>
                    </div>

                </div>

            </div>
            <div className=" mt-4 flex flex-wrap gap-2 text-xs ">
                {STATUS_ORDER.map((s) => (
                    <span key={s} 
                    className="inline-flex item-center gap-2 rounded-full border border-black/10 px-2 py-1">
                        <span 
                        className="h-2.5 w-2.5 rounded-full border border-black/10"
                        style={{
                            backgroundColor: s === "Applied" ? COLORS.applied
                                : s === "Interview" ? COLORS.interview
                                    : s === "Offer" ? COLORS.offer
                                        : COLORS.rejected,

                        }} />
                        {s}
                    </span>

                ))}
            </div>

        </section>
    );
}