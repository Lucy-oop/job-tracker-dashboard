import { button } from "framer-motion/client";

export default function GhostButton({
    className = "", children , ...props
}) { return (
    <button
    {...props} 
    className={"inline-flex items-center justify-center gap-2 rounded" + className}>
        {children}
    </button>
)
    
}
    

