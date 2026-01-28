import {ControlSortButton} from "./ControlSortButton.jsx";
import {Eye, Star, ThumbsDown, ThumbsUp} from "lucide-react"
import ControlButton from "./ControlButton.jsx";

export default function ControlsBar() {
    return (
        <section className="controls" aria-label="Filters and sorting (UI only)">
            <div className="controls__row">
                <label className="field">
                    <span className="field__label">Search</span>
                    <input
                        className="input"
                        type="search"
                        placeholder="Search by title or text..."
                    />
                </label>

                <label className="field">
                    <span className="field__label">Tag</span>
                    <select className="select" defaultValue="">
                        <option value="">All tags</option>
                        <option value="history">history</option>
                        <option value="american">american</option>
                        <option value="crime">crime</option>
                        <option value="magical">magical</option>
                        <option value="mystery">mystery</option>
                        <option value="love">love</option>
                        <option value="classic">classic</option>
                        <option value="fiction">fiction</option>
                        <option value="english">english</option>
                        <option value="french">french</option>
                    </select>
                </label>
            </div>

            <div className="controls__row">
                <div className="group" role="group" aria-label="Sort (UI only)">
                    <ControlSortButton
                        icon={ThumbsUp}
                        label="Likes"
                        direction="desc"
                        active
                    />

                    <ControlSortButton
                        icon={ThumbsDown}
                        label="Dislikes"
                        direction="desc"
                    />

                    <ControlSortButton
                        icon={Eye}
                        label="Views"
                        direction="desc"
                    />
                </div>

                <div className="group" role="group" aria-label="Favorites (UI only)">
                    <ControlButton icon={Star} label={"Favorites first"}/>
                    <ControlButton label={"Reset"}/>
                </div>
            </div>
        </section>
    );
}
