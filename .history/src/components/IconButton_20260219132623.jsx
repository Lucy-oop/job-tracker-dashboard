export default function IconButton({
    title,
    children,
    tone = "neutral",
    className = "",
    ...props
}) {
    const toneClass =
    tone === "danger" ? "hover:bg-red-50" : 
    


    return (
        <button>
            {children}
        </button>
    )
}