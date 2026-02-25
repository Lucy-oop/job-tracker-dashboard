export default function PrimaryButton({
    className = "",
    children,
    disabled,
    ...props
}){
    return (
        <button disabled={disabled} 
        {...props} 
        className={`        inline-flex items-center justify-center gap-2
        rounded-2xl px-4 py-2
        text-sm font-semibold
        border border-black/10
        bg-black text-white
        shadow-sm
        transition
        hover:opacity-90
        active:opacity-80
        disabled:opacity-60 disabled:cursor-not-allowed

        ${className}`}>
            {children}

        </button>
    );
}
