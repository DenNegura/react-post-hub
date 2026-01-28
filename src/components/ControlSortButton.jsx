import {ArrowDown, ArrowUp} from "lucide-react";

export const ControlSortButton = ({
                               icon: Icon,
                               label,
                               direction = "desc",
                               active = false,
                           }) => {
    return (
        <button
            type="button"
            className={`chip ${active ? "chip--active" : ""}`}
            aria-pressed={active}
        >
            {Icon && <Icon size={14}/>}
            <span>{label}</span>
            {direction === "asc" ? (
                <ArrowUp size={14}/>
            ) : (
                <ArrowDown size={14}/>
            )}
        </button>
    );
};
