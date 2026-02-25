export default function PrimaryButton({
    className = "",
    children,
    disabled,
    ...props
}){
    return (
        <button disabled={disabled} 
        {...props} 
        className={`inline
        ${className}`}>
            {children}

        </button>
    );
}
