export default function PrimaryButton({
    className = "",
    children,
    disabled,
    ...props
}){
    return (
        <button >
            {children}

        </button>
    );
}
