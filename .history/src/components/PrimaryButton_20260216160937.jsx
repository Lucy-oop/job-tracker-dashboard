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
             ga
        ${className}`}>
            {children}

        </button>
    );
}
