import { button } from "framer-motion/client";

export default function GhostButton({
    className = "", children , ...props
}) { return (
    <button
    {...props} 
    className={"inline-flex item" + className}>
        {children}
    </button>
)
    
}
    

