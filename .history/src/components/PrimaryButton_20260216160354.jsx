export default function PrimaryButton({
    className = "",
    children,
    disabled,
    ...props
}){
    return (
        <button disabled={disabled}  className="bg-yellow  ">
            {children}

        </button>
    );
}
