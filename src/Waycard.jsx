import { Link } from "react-router-dom";

function WayCard({ icon, title, description, link, linkText }) {
    return (
        <div className="way-card">
            <div className="way-icon">{icon}</div>

            <h3>{title}</h3>

            <p>{description}</p>

            <Link to={link}>
                {linkText} →
            </Link>
        </div>
    );
}

export default WayCard;