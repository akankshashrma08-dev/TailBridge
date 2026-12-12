
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import jordanPhoto from "./assets/JORDAN.jpeg";

function Home() {
    return (
        <>
            <Navbar />

            <main className="home-page">

                <section className="hero">
                    <div className="hero-content">
                        <div className="eyebrow">
                            FIND YOUR COMPANION
                        </div>

                        <h1>
                            Every tail deserves
                            <span> a loving home.</span>
                        </h1>

                        <p>
                            Connect with rescued animals waiting for someone
                            like you to give them a second chance at happiness.
                        </p>

                        <div className="hero-buttons">
                            <Link to="/adopt" className="primary-btn">
                                Adopt a pet →
                            </Link>

                            <Link to="/foster" className="secondary-btn">
                                Become a foster
                            </Link>
                        </div>
                    </div>

                    <div className="hero-image">
                        <img
                            src={jordanPhoto}
                            alt="Jordan, a happy rescued dog"
                        />
                    </div>
                </section>

                <section className="stats-section">
                    <div className="stat">
                        <h2>10K+</h2>
                        <p>Animals supported</p>
                    </div>

                    <div className="stat">
                        <h2>5K+</h2>
                        <p>Happy adoptions</p>
                    </div>

                    <div className="stat">
                        <h2>2K+</h2>
                        <p>Foster families</p>
                    </div>

                    <div className="stat">
                        <h2>100%</h2>
                        <p>Love & care</p>
                    </div>
                </section>

                <section className="why-section">
                    <div className="why-content">
                        <div className="eyebrow">WHY TAILBRIDGE</div>

                        <h2>
                            Small actions can make
                            <span> a big difference.</span>
                        </h2>

                        <p>
                            Every rescued animal deserves safety, care and
                            the chance to find a loving family.
                        </p>

                        <p>
                            TailBridge brings adoption, fostering and support
                            together in one simple place.
                        </p>

                        <Link to="/about" className="text-link">
                            Learn more about us →
                        </Link>
                    </div>
                </section>

                <section className="impact-section">
                    <div className="section-heading">
                        <div className="eyebrow">HOW YOU CAN HELP</div>

                        <h2>
                            There is more than one way
                            <span> to make a difference.</span>
                        </h2>

                        <p>Choose the way that feels right for you.</p>
                    </div>

                    <div className="ways-grid">
                        <div className="way-card">
                            <div className="way-icon">🐾</div>
                            <h3>Adopt</h3>
                            <p>
                                Give a rescued animal a permanent,
                                loving home.
                            </p>
                            <Link to="/adopt">Find a companion →</Link>
                        </div>

                        <div className="way-card">
                            <div className="way-icon">🏠</div>
                            <h3>Foster</h3>
                            <p>
                                Open your home temporarily and help
                                an animal feel safe again.
                            </p>
                            <Link to="/foster">Become a foster →</Link>
                        </div>

                        <div className="way-card">
                            <div className="way-icon">❤️</div>
                            <h3>Support</h3>
                            <p>
                                Your contribution helps provide food,
                                shelter and medical care.
                            </p>
                            <Link to="/donate">Support an animal →</Link>
                        </div>
                    </div>
                </section>

                <section className="home-story">
                    <div className="home-story-image">
                        <img
                            src={jordanPhoto}
                            alt="Jordan, a rescued dog"
                            loading="lazy"
                        />
                    </div>

                    <div className="home-story-content">
                        <div className="eyebrow">EVERY PAW MATTERS</div>

                        <h2>
                            Sometimes a second chance
                            <span> changes everything.</span>
                        </h2>

                        <p>
                            From rescued animals waiting for a family to
                            people looking for their perfect companion,
                            every connection creates a new beginning.
                        </p>

                        <Link to="/stories" className="text-link">
                            Read happy stories →
                        </Link>
                    </div>
                </section>

                <section className="donate-final-cta">
                    <div className="eyebrow">
                        START YOUR TAILBRIDGE JOURNEY
                    </div>

                    <h2>
                        Ready to make
                        <span> a difference?</span>
                    </h2>

                    <p>
                        Adopt, foster or support a rescued animal today.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/adopt" className="primary-btn">
                            Meet the animals →
                        </Link>

                        <Link to="/donate" className="secondary-btn">
                            Donate now
                        </Link>
                    </div>
                </section>

            </main>

            <Footer />
        </>
    );
}

export default Home;
