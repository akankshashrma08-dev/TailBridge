import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Donate() {
    const navigate = useNavigate();

    const [amount, setAmount] = useState("");
    const [frequency, setFrequency] = useState("one-time");

    const presetAmounts = [500, 1000, 2500, 5000];

    const continueDonation = () => {
        const numericAmount = Number(amount);

        if (!numericAmount || numericAmount <= 0) {
            alert("Please enter a valid donation amount.");
            return;
        }

        localStorage.setItem(
            "tailbridgePendingDonation",
            JSON.stringify({
                amount: numericAmount,
                frequency: frequency,
            })
        );

        navigate("/donate/details");
    };

    return (
        <>
            <Navbar />

            <main className="inner-page">

                {/* HERO */}
                <section className="page-hero donate-hero">
                    <div>
                        <div className="eyebrow">
                            SUPPORT TAILBRIDGE
                        </div>

                        <h1>
                            Your kindness can
                            <span> change a life.</span>
                        </h1>

                        <p>
                            Every contribution helps provide food,
                            shelter, care and opportunities for rescued
                            animals.
                        </p>
                    </div>
                </section>

                {/* DONATION SECTION */}
                <section className="donation-section">

                    <div className="donation-copy">
                        <div className="eyebrow">
                            MAKE AN IMPACT
                        </div>

                        <h2>
                            Give what you can.
                            <span> Every bit matters.</span>
                        </h2>

                        <p>
                            Your support helps us continue connecting
                            rescued animals with people who care.
                        </p>

                        <div className="donation-impact">

                            <div>
                                <span>🍲</span>
                                <p>Food & daily care</p>
                            </div>

                            <div>
                                <span>🏠</span>
                                <p>Safe shelter</p>
                            </div>

                            <div>
                                <span>❤️</span>
                                <p>Medical support</p>
                            </div>

                        </div>
                    </div>

                    {/* DONATION BOX */}
                    <div className="donation-box">

                        <h3>
                            Choose your contribution
                        </h3>

                        {/* FREQUENCY */}
                        <div className="frequency-buttons">

                            <button
                                type="button"
                                className={
                                    frequency === "one-time"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setFrequency("one-time")
                                }
                            >
                                One-time
                            </button>

                            <button
                                type="button"
                                className={
                                    frequency === "monthly"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setFrequency("monthly")
                                }
                            >
                                Monthly
                            </button>

                        </div>

                        {/* PRESET AMOUNTS */}
                        <div className="amount-grid">

                            {presetAmounts.map((value) => (
                                <button
                                    type="button"
                                    key={value}
                                    className={
                                        Number(amount) === value
                                            ? "selected"
                                            : ""
                                    }
                                    onClick={() =>
                                        setAmount(String(value))
                                    }
                                >
                                    ₹{value.toLocaleString("en-IN")}
                                </button>
                            ))}

                        </div>

                        {/* CUSTOM AMOUNT */}
                        <label className="amount-label">
                            Custom amount

                            <div className="amount-input">
                                <span>₹</span>

                                <input
                                    type="number"
                                    min="1"
                                    value={amount}
                                    onChange={(e) =>
                                        setAmount(e.target.value)
                                    }
                                    placeholder="Enter amount"
                                />
                            </div>
                        </label>

                        {/* CONTINUE */}
                        <button
                            type="button"
                            className="button-primary donation-button"
                            onClick={continueDonation}
                        >
                            Continue to donation →
                        </button>

                        <small>
                            This demo does not process real payments.
                        </small>

                    </div>
                </section>

                {/* OTHER WAYS */}
                <section className="impact-section">

                    <div className="section-heading">

                        <div className="eyebrow">
                            OTHER WAYS TO HELP
                        </div>

                        <h2>
                            Support can take
                            <span> many forms.</span>
                        </h2>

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
                                Give an animal the permanent home
                                they've been waiting for.
                            </p>

                            <Link to="/adopt">
                                Start adopting →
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
                                Give a rescued animal a safe place
                                while they wait for adoption.
                            </p>

                            <Link to="/foster">
                                Become a foster →
                            </Link>

                        </div>

                        {/* STORIES */}
                        <div className="way-card">

                            <div className="way-icon">
                                📖
                            </div>

                            <h3>
                                Share stories
                            </h3>

                            <p>
                                Discover the happy endings created
                                by our community.
                            </p>

                            <Link to="/stories">
                                Read stories →
                            </Link>

                        </div>

                    </div>

                </section>

            </main>

            <Footer />
        </>
    );
}

export default Donate;