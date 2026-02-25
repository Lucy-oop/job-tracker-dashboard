import { button } from "framer-motion/client";

export default function GhostButton({
    className = "", children , ...props
}) { return (
    <button
    {...} className={"" + className}>
        {children}
    </button>
)
    
}
    

