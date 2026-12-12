import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="footer-brand">
                    <Link to="/" className="footer-logo">
                        TailBridge 🐾
                    </Link>

                    <p>
                        Connecting rescued animals with people who believe
                        every tail deserves a loving home.
                    </p>
                </div>

                <div className="footer-column">
                    <h4>Explore</h4>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/adopt">Adopt</Link>
                    <Link to="/foster">Foster</Link>
                </div>

                <div className="footer-column">
                    <h4>Support</h4>
                    <Link to="/donate">Donate</Link>
                    <Link to="/stories">Stories</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </div>

                <div className="footer-column">
                    <h4>Contact</h4>
                    <p>hello@tailbridge.org</p>
                    <p>+91 98771 69012</p>
                    <p>+91 78884 11106</p>
                    <p>India</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 TailBridge. Made with love for every paw.</p>

                <div>
                    <span>🐾</span>
                    <span>❤️</span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;