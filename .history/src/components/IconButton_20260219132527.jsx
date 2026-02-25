export default function IconButton({
    title,
    children,
    tone = "neutral",
    className = "",
    ...props
}) {

    return (
        <button>
            {children}
        </button>
    )
}