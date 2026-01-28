import Header from "./components/Header.jsx";
import ControlsBar from "./components/ControlsBar.jsx";
import PostList from "./components/PostList.jsx";
import { posts } from "./data/posts.js";
import "./styles.css";

export default function App() {
    return (
        <div className="app">
            <Header />

            <main className="main">
                <ControlsBar />
                <PostList posts={posts} />
            </main>

            <footer className="footer" id="about">
                <div className="footer__inner">
                    <div>© {new Date().getFullYear()} PostsHub</div>
                    <div className="footer__muted">All Rights Reserved</div>
                </div>
            </footer>
        </div>
    );
}
