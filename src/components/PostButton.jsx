const PostButton = ({icon: Icon, label}) => {

    return (
        <button className="btn" type="button">
            {Icon && <Icon size={16} className={"btn-icon"}/>}
            {label}
        </button>
    )
}

export default PostButton;