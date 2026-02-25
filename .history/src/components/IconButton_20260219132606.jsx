export default function IconButton({
    title,
    children,
    tone = "neutral",
    className = "",
    ...props
}) {
    const toneClass =
    tone === "danger" ? "hover"


    return (
        <button>
            {children}
        </button>
    )
}