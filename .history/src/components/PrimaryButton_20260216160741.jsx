export default function PrimaryButton({
    className = "",
    children,
    disabled,
    ...props
}){
    return (
        <button disabled={disabled} 
        {...props} 
        className={`bg-ye
        ${className}`}>
            {children}

        </button>
    );
}
