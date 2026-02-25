export default function PrimaryButton({
    className = "",
    children,
    disabled,
    ...props
}){
    return (
        <button disabled={disabled} 
        {...props} 
        className={`bg-yellow-400
        ${className}`}>
            {children}

        </button>
    );
}
