export default function PrimaryButton({
    className = "",
    children,
    disabled,
    ...props
}){
    return (
        <button dis className="bg-yellow  ">
            {children}

        </button>
    );
}
