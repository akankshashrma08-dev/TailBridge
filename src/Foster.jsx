import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Foster() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <>
            <Navbar />

            <main className="inner-page">

                <section className="page-hero foster-hero">
                    <div>
                        <div className="eyebrow">
                            BECOME A FOSTER
                        </div>

                        <h1>
                            Open your home.
                            <span> Change a life.</span>
                        </h1>

                        <p>
                            Fostering gives a rescued animal a safe,
                            temporary place to heal, grow and prepare
                            for a permanent family.
                        </p>
                    </div>
                </section>

                <section className="foster-intro">
                    <div className="foster-image">
                        <img
                            src="https://media.4-paws.org/2/6/3/d/263df793ac1cda3afb035b8b30907b18307075c4/VIER%20PFOTEN_2016-10-20_009-1807x1251.jpg"
                            alt="Dog spending time with a person"
                        />
                    </div>

                    <div className="foster-content">
                        <div className="eyebrow">
                            WHY FOSTER?
                        </div>

                        <h2>
                            Your home can be
                            <span> their safe place.</span>
                        </h2>

                        <p>
                            Some animals aren't ready for permanent
                            adoption immediately. A foster home gives
                            them stability while they prepare for their
                            next chapter.
                        </p>

                        <div className="foster-benefits">
                            <div>
                                <span>🏠</span>
                                <p>Provide a safe environment</p>
                            </div>

                            <div>
                                <span>❤️</span>
                                <p>Help an animal build confidence</p>
                            </div>

                            <div>
                                <span>🐾</span>
                                <p>Prepare them for adoption</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="foster-form-section">
                    <div className="form-heading">
                        <div className="eyebrow">
                            FOSTER APPLICATION
                        </div>

                        <h2>
                            Tell us a little
                            <span> about yourself.</span>
                        </h2>
                    </div>

                    {submitted ? (
                        <div className="success-box">
                            <div>❤️</div>
                            <h2>Thank you!</h2>
                            <p>
                                Your foster interest form has been
                                submitted successfully. Our team will
                                be in touch with you soon.
                            </p>

                            <button
                                onClick={() => setSubmitted(false)}
                                className="button-primary"
                            >
                                Submit another response
                            </button>
                        </div>
                    ) : (
                        <form
                            className="main-form"
                            onSubmit={handleSubmit}
                        >
                            <div className="form-row">
                                <label>
                                    Full name
                                    <input
                                        type="text"
                                        required
                                        placeholder="Your name"
                                    />
                                </label>

                                <label>
                                    Email
                                    <input
                                        type="email"
                                        required
                                        placeholder="you@example.com"
                                    />
                                </label>
                            </div>

                            <div className="form-row">
                                <label>
                                    Phone
                                    <input
                                        type="tel"
                                        required
                                        placeholder="+91"
                                    />
                                </label>

                                <label>
                                    City
                                    <input
                                        type="text"
                                        required
                                        placeholder="Your city"
                                    />
                                </label>
                            </div>

                            <label>
                                What type of animal would you like to foster?
                                <select required>
                                    <option value="">
                                        Select one
                                    </option>
                                    <option>Dog</option>
                                    <option>Cat</option>
                                    <option>Either</option>
                                </select>
                            </label>

                            <label>
                                Tell us why you'd like to foster
                                <textarea
                                    required
                                    rows="5"
                                    placeholder="Tell us a little about yourself..."
                                />
                            </label>

                            <button
                                type="submit"
                                className="button-primary form-submit"
                            >
                                Submit application →
                            </button>
                        </form>
                    )}

                </section>

            </main>

            <Footer />
        </>
    );
}

export default Foster;