import { Link } from "react-router-dom";

function PetCard({ pet }) {
    return (
        <article className="pet-card">
            <div className="pet-image-wrapper">
                <img src={pet.image} alt={pet.name} />

                <span className="pet-status">
                    {pet.status}
                </span>
            </div>

            <div className="pet-info">
                <div className="pet-name-row">
                    <h3>{pet.name}</h3>
                    <span>{pet.gender}</span>
                </div>

                <p className="pet-details">
                    {pet.type} · {pet.age} · {pet.location}
                </p>

                <p className="pet-description">
                    {pet.description}
                </p>

                <Link to="/adopt" className="pet-button">
                    Meet {pet.name} →
                </Link>
            </div>
        </article>
    );
}

export default PetCard;