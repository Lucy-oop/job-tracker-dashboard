export default function IconButton({
    title,
    children,
    tone = "neutral",
    className = "",
    ...props
}) {
    const toneClass =
    tone === "danger" ? "hover:bg-red-50" : 
    tone === "primary" ? "hover:bg-black/5" :
    "hover:bg-black/5";

    return (
        <button
        {...props}
        title={title}
        className={`h-10 w-10 rounded-2xl border border-black/10 bg-white *:grid place-items-center transition
        active:scale-[0.98]
        ${toneClass}
        ${className} `}>
            {children}
        </button>

    )
}