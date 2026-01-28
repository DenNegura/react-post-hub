import PostCard from "./PostCard.jsx";

export default function PostList({ posts }) {
    return (
        <section className="list" id="posts" aria-label="Posts list">
            <div className="list__header">
                <h1 className="pageTitle">Posts</h1>
                <div className="pageSubtitle">Static UI (no logic)</div>
            </div>

            <div className="grid">
                {posts.map((p) => (
                    <PostCard key={p.id} post={p} />
                ))}
            </div>
        </section>
    );
}
