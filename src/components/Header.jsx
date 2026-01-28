export default function Header() {
    return (
        <header className="header">
            <div className="header__left">
                <div className="avatar" aria-hidden="true">DN</div>
                <div className="header__meta">
                    <div className="header__appName">PostsHub</div>
                    <div className="header__userName">Denis Negura</div>
                </div>
            </div>

            <nav className="header__nav" aria-label="Primary">
                <a className="header__link" href="#">Posts</a>
                <a className="header__link" href="#">Favorites</a>
                <a className="header__link" href="#">About</a>
            </nav>
        </header>
    );
}
