export default function PrimaryButton({
    className = "",
    children,
    disabled,
    ...props
}) {
    return (
        <button disabled={disabled}
            {...props}
            className={`
            inline-flex 
            justify-center
             items-center
             gap-2
             bg-black
             text-white text-sm font-semibold
             px-4 py-2 rounded-2xl
             border border-black/10
             shadow-sm transition 
             hover:opacity-90
             active:opacity-80
             disabled:opacity-60 disabled:cursor-not-allowed

        ${className}`}>
            {children}

        </button>
    );
}
