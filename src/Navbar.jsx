
import { Link, NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar" aria-label="Main navigation">
            <Link to="/" className="logo">
                TailBridge <span>🐾</span>
            </Link>

            <div className="nav-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/adopt">Adopt</NavLink>
                <NavLink to="/foster">Foster</NavLink>
                <NavLink to="/donate">Donate</NavLink>
                <NavLink to="/stories">Stories</NavLink>
                <NavLink to="/contact">Contact</NavLink>
                <NavLink to="/applications">My Applications</NavLink>
                <NavLink to="/login" className="nav-login">Login</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;
