import Tag from "./Tag.jsx";
import {Star, ThumbsUp, ThumbsDown} from "lucide-react";
import PostButton from "./PostButton.jsx";

export default function PostCard({ post }) {
    return (
        <article className="card">
            <header className="card__header">
                <div className="card__id">#{post.id}</div>
                <h2 className="card__title">{post.title}</h2>
            </header>

            <p className="card__body">{post.body}</p>

            <div className="card__tags" aria-label="Tags">
                {post.tags.map((t) => (
                    <Tag key={t} text={t} />
                ))}
            </div>

            <div className="card__stats" aria-label="Stats">
                <div className="stat">
                    <span className="stat__label">Likes</span>
                    <span className="stat__value">{post.reactions.likes}</span>
                </div>
                <div className="stat">
                    <span className="stat__label">Dislikes</span>
                    <span className="stat__value">{post.reactions.dislikes}</span>
                </div>
                <div className="stat">
                    <span className="stat__label">Views</span>
                    <span className="stat__value">{post.views}</span>
                </div>
            </div>

            <footer className="card__actions">
                <button className="btn btn--ghost" type="button" disabled>
                    Learn more
                </button>

                <div className="card__actionsRight">
                    <PostButton icon={ThumbsUp} label={"Like"}/>
                    <PostButton icon={ThumbsDown} label={"Dislike"}/>
                    <PostButton icon={Star} label={"Add to favorites"}/>
                </div>
            </footer>
        </article>
    );
}
