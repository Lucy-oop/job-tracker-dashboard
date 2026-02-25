export default function PrimaryButton({
    className = "",
    children,
    disabled,
    ...props
}){
    return (
        <button disabled={disabled} 
        {...props} 
        className={`
            inline-flex 
            justify-center
            algin
        ${className}`}>
            {children}

        </button>
    );
}
