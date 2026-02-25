import { motion } from "framer-motion";
import { XCircle } from "lucide-react";
import IconButton from "./IconButton";

export default function JobModal({
    open,
    title,
    children,
    onClose
}) {
    if (!open) return null;

    return(
        <div className="fixed inset-0 z-50">
            <div className="abosolute inset-0 bg-black/30" onClick={onClose} aria-hidden
            onClick={onClose} aria-hidden />

            <div className="abosolute inset-0 p-4 grid- place-items-center">
                <motion.div 
                initial={{ opacity:0,y:8 ,scale:0.98 }}
                animate={{ opacity :1, y:0,scale :1}}
                className="w-full max-w-xl rounded-3xl border border-black/10 bg-white shadow-xl"
                style={{ boxShadow :"0 25px 60px  rgba(0,0,0,0.25)"}}>
                    {/* Header */}
                    <div className="p-4 md:p-6 flex items-start justify-between gap-4 border-b border-black/10">
                        <div>
                            <div className="text-lg font-semibold tracking-tight">{title}</div>
                            <div className="text-sm text-black/60">
                             Keep it simple — recruiters love clean CRUD + filters.
                            </div>
                        </div>

                        <IconButton title="Close" onClick={onClose}>
                            <XCircle className="h-5 w-5" />
                        </IconButton>
                    </div>

                    <div className="p-4 md:p-6 max-h-[75vh] overflow-auto">
                        {children}
                    </div>
                </motion.div>
            </div>


        </div>
    )
}