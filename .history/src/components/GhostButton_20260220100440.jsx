import { button } from "framer-motion/client";

export default function GhostButton({
    className = "", children , ...props
}) { return (
    <button
    {...props} 
    className={"inline-flex items-center justify-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium border border-black/10 bg-white hover:bg-black/5 active:bg-black/10 transition disabled:opacity-60 disabled:cursor-not-allowed " + className}>
        {children}
    </button>
)
    
}
    

