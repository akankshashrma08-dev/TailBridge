
import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
    return (
        <div className="not-found">
            <div className="not-found-content">

                <span className="not-found-paw">🐾</span>

                <h1>404</h1>

                <h2>Oops! This page wandered off.</h2>

                <p>
                    Looks like the page you're searching for
                    doesn't exist or has been moved.
                    Let's help you find your way back home!
                </p>

                <Link to="/" className="not-found-btn">
                    Back to Home
                </Link>

            </div>
        </div>
    );
}

export default NotFound;
