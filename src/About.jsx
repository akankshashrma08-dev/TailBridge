import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function About() {
    return (
        <>
            <Navbar />

            <main className="inner-page">

                {/* HERO */}
                <section className="page-hero about-page-hero">
                    <div>
                        <div className="eyebrow">
                            ABOUT TAILBRIDGE
                        </div>

                        <h1>
                            Building bridges between
                            <span> paws and people.</span>
                        </h1>

                        <p>
                            TailBridge exists to make it easier for rescued
                            animals and caring people to find each other.
                        </p>
                    </div>
                </section>

                {/* MISSION */}
                <section className="about-mission">

                    <div className="about-image">
                        <img
                            src="https://i.pinimg.com/736x/e7/a7/28/e7a728b2ba2349b22c8f1743ce497757.jpg"
                            alt="Person caring for a rescued dog"
                        />
                    </div>

                    <div className="about-content">
                        <div className="eyebrow">
                            OUR MISSION
                        </div>

                        <h2>
                            A better future starts
                            <span> with one connection.</span>
                        </h2>

                        <p>
                            We believe every rescued animal deserves a safe
                            place, compassionate care and the opportunity to
                            become part of a loving family.
                        </p>

                        <p>
                            TailBridge brings adoption, fostering and
                            community support together so that helping an
                            animal becomes simpler and more meaningful.
                        </p>

                        <Link
                            to="/adopt"
                            className="button-primary"
                        >
                            Find a companion →
                        </Link>
                    </div>

                </section>

                {/* VALUES */}
                <section className="values-section">

                    <div className="section-heading">
                        <div className="eyebrow">
                            WHAT WE BELIEVE
                        </div>

                        <h2>
                            Compassion should always
                            <span> have a place.</span>
                        </h2>
                    </div>

                    <div className="values-grid">

                        <div className="value-card">
                            <span>01</span>

                            <h3>
                                Every animal matters
                            </h3>

                            <p>
                                Every rescued animal deserves care,
                                patience and respect.
                            </p>
                        </div>

                        <div className="value-card">
                            <span>02</span>

                            <h3>
                                People can help
                            </h3>

                            <p>
                                Adoption, fostering and small acts of
                                support can create lasting change.
                            </p>
                        </div>

                        <div className="value-card">
                            <span>03</span>

                            <h3>
                                Community is powerful
                            </h3>

                            <p>
                                When caring people work together,
                                more animals can be helped.
                            </p>
                        </div>

                    </div>

                </section>

                {/* THREE WAYS TO HELP */}
                <section className="impact-section">

                    <div className="section-heading">
                        <div className="eyebrow">
                            THREE WAYS TO HELP
                        </div>

                        <h2>
                            You can be part of the
                            <span> bridge.</span>
                        </h2>

                        <p>
                            Choose the way that feels right for you.
                        </p>
                    </div>

                    <div className="ways-grid">

                        {/* ADOPT */}
                        <div className="way-card">
                            <div className="way-icon">
                                🐾
                            </div>

                            <h3>
                                Adopt
                            </h3>

                            <p>
                                Give an animal a loving permanent home
                                and start a beautiful new chapter together.
                            </p>

                            <Link to="/adopt">
                                Explore adoption →
                            </Link>
                        </div>

                        {/* FOSTER */}
                        <div className="way-card">
                            <div className="way-icon">
                                🏠
                            </div>

                            <h3>
                                Foster
                            </h3>

                            <p>
                                Give an animal a safe temporary home while
                                they wait for their forever family.
                            </p>

                            <Link to="/foster">
                                Learn about fostering →
                            </Link>
                        </div>

                        {/* DONATE */}
                        <div className="way-card">
                            <div className="way-icon">
                                ❤️
                            </div>

                            <h3>
                                Donate
                            </h3>

                            <p>
                                Help provide rescued animals with food,
                                shelter, care and other essential resources.
                            </p>

                            <Link to="/donate">
                                Support TailBridge →
                            </Link>
                        </div>

                    </div>

                </section>

                {/* CONTACT */}
                <section className="contact-strip">

                    <div>
                        <div className="eyebrow">
                            HAVE A QUESTION?
                        </div>

                        <h2>
                            We'd love to hear
                            <span> from you.</span>
                        </h2>
                    </div>

                    <Link to="/contact">
                        Contact us →
                    </Link>

                </section>

            </main>

            <Footer />
        </>
    );
}

export default About;