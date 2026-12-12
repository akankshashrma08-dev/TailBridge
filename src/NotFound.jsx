import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function NotFound() {
    return (
        <>
            <Navbar />

            <main className="not-found-page">
                <div className="not-found-card">
                    <div className="not-found-number">
                        404
                    </div>

                    <div className="eyebrow">
                        OH NO, LITTLE PAW
                    </div>

                    <h1>
                        This page wandered
                        <span> away.</span>
                    </h1>

                    <p>
                        The page you're looking for doesn't exist
                        or may have moved.
                    </p>

                    <Link
                        to="/"
                        className="button-primary"
                    >
                        Back to home →
                    </Link>
                </div>
            </main>

            <Footer />
        </>
    );
}

export default NotFound;