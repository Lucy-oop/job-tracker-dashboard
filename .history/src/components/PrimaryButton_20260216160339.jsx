export default function PrimaryButton({
    className = "",
    children,
    disabled,
    ...props
}){
    return (
        <button  className="bg-yellow  ">
            {children}

        </button>
    );
}
