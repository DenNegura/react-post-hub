const ControlButton = ({icon: Icon, label}) => {
    return (
        <button type="button" className={"chip"}>
            {Icon && <Icon size={14}/>}
            <span>{label}</span>
        </button>
    )
}

export default ControlButton;