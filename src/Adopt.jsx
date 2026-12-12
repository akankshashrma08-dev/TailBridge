
import { useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { usePets } from "./context/PetContext";
import useDebounce from "./hooks/useDebounce";
import DogApiGallery from "./components/DogApiGallery";
import Toast from "./components/Toast";

function Adopt() {
    const {
        pets,
        favourites,
        toggleFavourite
    } = usePets();

    const [search, setSearch] = useState("");
    const [type, setType] = useState("All");
    const [sort, setSort] = useState("name");
    const [page, setPage] = useState(1);
    const [tab, setTab] = useState("all");
    const [toast, setToast] = useState("");

    const debouncedSearch = useDebounce(search, 400);
    const PAGE_SIZE = 6;

    const filteredPets = useMemo(() => {
        const query = debouncedSearch.toLowerCase().trim();

        let result = pets.filter(pet => {
            const matchesSearch =
                pet.name.toLowerCase().includes(query) ||
                pet.location.toLowerCase().includes(query) ||
                pet.type.toLowerCase().includes(query);

            const matchesType =
                type === "All" || pet.type === type;

            const matchesFavourite =
                tab === "all" || favourites.includes(pet.id);

            return matchesSearch &&
                matchesType &&
                matchesFavourite;
        });

        return [...result].sort((a, b) => {
            if (sort === "location") {
                return a.location.localeCompare(b.location);
            }

            if (sort === "type") {
                return a.type.localeCompare(b.type);
            }

            return a.name.localeCompare(b.name);
        });
    }, [pets, debouncedSearch, type, sort, tab, favourites]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredPets.length / PAGE_SIZE)
    );

    const visiblePets = useMemo(() => {
        return filteredPets.slice(
            (page - 1) * PAGE_SIZE,
            page * PAGE_SIZE
        );
    }, [filteredPets, page]);

    const handleFavourite = useCallback((pet) => {
        toggleFavourite(pet.id);

        setToast(
            favourites.includes(pet.id)
                ? `${pet.name} removed from favourites`
                : `${pet.name} added to favourites`
        );
    }, [toggleFavourite, favourites]);

    const resetFilters = () => {
        setSearch("");
        setType("All");
        setSort("name");
        setTab("all");
        setPage(1);
    };

    return (
        <>
            <Navbar />

            <main className="adopt-page">

                <section className="page-hero">
                    <div className="eyebrow">
                        FIND YOUR COMPANION
                    </div>

                    <h1>
                        Meet animals
                        <span> looking for love.</span>
                    </h1>

                    <p>
                        Every animal deserves a safe and loving home.
                        Find your perfect companion.
                    </p>
                </section>

                <section className="ce3-controls">

                    <label htmlFor="pet-search">
                        Search pets
                        <input
                            id="pet-search"
                            type="search"
                            placeholder="Name, city or animal type..."
                            value={search}
                            onChange={event => {
                                setSearch(event.target.value);
                                setPage(1);
                            }}
                        />
                    </label>

                    <label htmlFor="pet-type">
                        Animal type
                        <select
                            id="pet-type"
                            value={type}
                            onChange={event => {
                                setType(event.target.value);
                                setPage(1);
                            }}
                        >
                            <option value="All">All animals</option>
                            <option value="Dog">Dogs</option>
                            <option value="Cat">Cats</option>
                            <option value="Other">Other</option>
                        </select>
                    </label>

                    <label htmlFor="pet-sort">
                        Sort by
                        <select
                            id="pet-sort"
                            value={sort}
                            onChange={event => setSort(event.target.value)}
                        >
                            <option value="name">Name</option>
                            <option value="location">Location</option>
                            <option value="type">Animal type</option>
                        </select>
                    </label>

                </section>

                <div className="ce3-tabs">
                    <button
                        className={tab === "all" ? "active" : ""}
                        onClick={() => {
                            setTab("all");
                            setPage(1);
                        }}
                    >
                        All pets ({pets.length})
                    </button>

                    <button
                        className={tab === "favourites" ? "active" : ""}
                        onClick={() => {
                            setTab("favourites");
                            setPage(1);
                        }}
                    >
                        Favourites ({favourites.length})
                    </button>
                </div>

                <section className="adopt-results-heading">
                    <div>
                        <div className="eyebrow">
                            AVAILABLE FOR ADOPTION
                        </div>
                        <h2>Find your new best friend.</h2>
                    </div>

                    <p>{filteredPets.length} animals found</p>
                </section>

                <section className="pets-grid">

                    {visiblePets.length > 0 ? (
                        visiblePets.map(pet => (
                            <article className="pet-card" key={pet.id}>

                                <div className="pet-image">
                                    <img
                                        src={pet.image}
                                        alt={pet.name}
                                        loading="lazy"
                                    />
                                </div>

                                <div className="pet-card-content">

                                    <div className="pet-card-top">
                                        <div>
                                            <h3>{pet.name}</h3>
                                            <span className="pet-type">
                                                {pet.type}
                                            </span>
                                        </div>

                                        <span className="pet-status">
                                            {pet.status}
                                        </span>
                                    </div>

                                    <div className="pet-meta">
                                        <span>{pet.age}</span>
                                        <span>•</span>
                                        <span>{pet.gender}</span>
                                    </div>

                                    <p>{pet.description}</p>

                                    <div className="pet-location">
                                        📍 {pet.location}
                                    </div>

                                    <div className="ce3-card-actions">
                                        <Link
                                            to={`/apply/${pet.id}`}
                                            className="pet-button"
                                        >
                                            I'm interested →
                                        </Link>

                                        <button
                                            className="ce3-favourite"
                                            aria-pressed={favourites.includes(pet.id)}
                                            onClick={() => handleFavourite(pet)}
                                        >
                                            {favourites.includes(pet.id)
                                                ? "♥ Saved"
                                                : "♡ Save"}
                                        </button>
                                    </div>

                                </div>
                            </article>
                        ))
                    ) : (
                        <div className="no-pets">
                            <div className="way-icon">🐾</div>
                            <h3>No animals found</h3>
                            <p>Try another search or filter.</p>
                            <button onClick={resetFilters}>
                                Reset filters
                            </button>
                        </div>
                    )}

                </section>

                <div className="ce3-pagination">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage(current => current - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {page} of {totalPages}
                    </span>

                    <button
                        disabled={page >= totalPages}
                        onClick={() => setPage(current => current + 1)}
                    >
                        Next
                    </button>
                </div>

                <DogApiGallery />

                <section className="adopt-help">
                    <div className="adopt-help-content">
                        <div className="eyebrow">
                            NOT READY TO ADOPT?
                        </div>

                        <h2>
                            You can still
                            <span> make a difference.</span>
                        </h2>

                        <p>
                            Foster an animal or support our mission.
                        </p>

                        <div className="hero-buttons">
                            <Link to="/foster" className="primary-btn">
                                Become a foster →
                            </Link>

                            <Link to="/donate" className="secondary-btn">
                                Support an animal
                            </Link>
                        </div>
                    </div>
                </section>

            </main>

            <Footer />

            <Toast
                message={toast}
                onClose={() => setToast("")}
            />
        </>
    );
}

export default Adopt;
