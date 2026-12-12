
import useDogGallery from "../hooks/useDogGallery";

function DogApiGallery() {
    const { dogs, loading, error, fetchDogs } = useDogGallery();

    return (
        <section className="ce3-api-gallery">
            <div className="section-heading">
                <div className="eyebrow">DISCOVER MORE FRIENDS</div>
                <h2>Meet more adorable dogs.</h2>
                <p>Live photographs fetched using a third-party REST API.</p>
            </div>

            {loading && (
                <p role="status">Loading dog photographs...</p>
            )}

            {error && (
                <div role="alert">
                    <p>{error}</p>
                    <button onClick={fetchDogs}>Retry</button>
                </div>
            )}

            {!loading && !error && (
                <>
                    <div className="ce3-api-grid">
                        {dogs.map((dog, index) => (
                            <div className="ce3-api-card" key={dog}>
                                <img
                                    src={dog}
                                    alt={`Dog photograph ${index + 1}`}
                                    loading="lazy"
                                />
                                <p>Meet a new friend 🐾</p>
                            </div>
                        ))}
                    </div>

                    <button
                        className="primary-btn"
                        onClick={fetchDogs}
                    >
                        Load more dogs →
                    </button>
                </>
            )}
        </section>
    );
}

export default DogApiGallery;
