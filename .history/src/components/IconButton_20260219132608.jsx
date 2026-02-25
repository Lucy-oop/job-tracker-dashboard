export default function IconButton({
    title,
    children,
    tone = "neutral",
    className = "",
    ...props
}) {
    const toneClass =
    tone === "danger" ? "hover:bg"


    return (
        <button>
            {children}
        </button>
    )
}