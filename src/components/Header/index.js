import "./index.css";

export default function Header({ search, setSearch }) {
    return (
        <div className="header-bar">
            <div className="brand">Task Tracker</div>

            <input
                className="search-bar"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div className="header-filler"></div>
        </div>
    );
}
