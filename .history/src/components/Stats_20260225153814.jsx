import { Briefcase,Filter,CheckCircle2,Clock } from "lucide-react";

const COLORS = {
  applied: "#A3CCDA",
  interview: "#F8F7BA",
  offer: "#BDE3C3",
  rejected: "#F5D2D2",

};
 function StatCard({ title,value,icon,bg}) {
    const IconComponent = icon;
    
    return (
        <div className="rounded-2xl border border-black/10 bg-white shadow-sm p-4 md:p-5 flex items-center gap-3"
        style={{ boxShadow:"0 8px 18px rgba(0,0,0,0.06)"}}>
            <div className="h-11 w-11 rounded-2xl grid place-items-center border border-black/10" 
            style={{backgroundColor:bg
            }}> <IconComponent className="h-5 5-5" /></div>
            <div className="min-w-0">
                <div className="text-sm text-black/60">{title}</div>
                <div className="text-2xl font-semibold tracking-tight"> {value}</div>
               
              
            </div>

        </div>
    )
 }

 export default function Stats({ stats }) {
    return (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            <div className="rounded-2xl border border-black/10 bg-white shadow-sm p-4 md:p-5 flex items-center gap-3 col-span-2 lg:col-span-1"
            style={{boxShadow:"0 8px 18px rgba(0,0,0,0.06)"}}>
                <div className="h-11 w-11 rounded-2xl grid place-items-center border border-black/10 "
                style={{backgroundColor: "rgba(0,0,0,0.04)"}}>
                    <Clock className="h-5 w-5" /></div>
                <div>
                    <div className="text-sm font-black/60">Total</div>
                    <div className="text-2xl font-semibold tracking-tight">{stats.total}</div></div>
            </div>
            {/* end total*/}
           
           <StatCard 
           title="Applied"
           value={stats.Applied}
           icon={Briefcase}
           bg={COLORS.applied}/>

           <StatCard 
           title="Interview"
           value={stats.Interview}
           icon={Filter}
           bg={COLORS.interview}/>

           <StatCard 
           title="Offers"
           value={stats.Offer}
           icon={CheckCircle2}
           bg={COLORS.offer}/>


        </section>
    )
 }
