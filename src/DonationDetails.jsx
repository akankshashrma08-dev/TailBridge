import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function DonationDetails() {
    const navigate = useNavigate();

    const savedDonation = JSON.parse(
        localStorage.getItem("tailbridgePendingDonation") || "null"
    );

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const amount = savedDonation?.amount || 0;
    const frequency = savedDonation?.frequency || "one-time";

    const handleSubmit = (e) => {
        e.preventDefault();

        const donation = {
            donorName: name,
            donorEmail: email,
            amount,
            frequency,
            date: new Date().toISOString(),
        };

        localStorage.setItem(
            "tailbridgeLastDonation",
            JSON.stringify(donation)
        );

        localStorage.removeItem(
            "tailbridgePendingDonation"
        );

        navigate("/donate/success");
    };

    if (!savedDonation) {
        return (
            <>
                <Navbar />

                <main className="inner-page">
                    <section className="empty-state donation-empty">
                        <span>🐾</span>

                        <h2>
                            No donation selected
                        </h2>

                        <p>
                            Please choose a donation amount first.
                        </p>

                        <Link
                            to="/donate"
                            className="button-primary"
                        >
                            Go to donations →
                        </Link>
                    </section>
                </main>

                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />

            <main className="inner-page">

                <section className="page-hero transaction-hero">
                    <div>
                        <div className="eyebrow">
                            DONATION DETAILS
                        </div>

                        <h1>
                            Complete your
                            <span> contribution.</span>
                        </h1>

                        <p>
                            You're almost there. Confirm your
                            information to complete this demo
                            donation.
                        </p>
                    </div>
                </section>

                <section className="transaction-section">

                    <div className="transaction-summary">
                        <div className="eyebrow">
                            YOUR CONTRIBUTION
                        </div>

                        <h2>
                            ₹
                            {Number(amount).toLocaleString(
                                "en-IN"
                            )}
                        </h2>

                        <p>
                            {frequency === "monthly"
                                ? "Monthly contribution"
                                : "One-time contribution"}
                        </p>

                        <div className="transaction-note">
                            <span>🐾</span>

                            <p>
                                Your support helps rescued animals
                                receive food, shelter and care.
                            </p>
                        </div>
                    </div>

                    <form
                        className="main-form transaction-form"
                        onSubmit={handleSubmit}
                    >
                        <h3>
                            Donor information
                        </h3>

                        <label>
                            Full name
                            <input
                                type="text"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                                required
                                placeholder="Your full name"
                            />
                        </label>

                        <label>
                            Email address
                            <input
                                type="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                required
                                placeholder="you@example.com"
                            />
                        </label>

                        <div className="demo-payment-box">
                            <span>🔒</span>

                            <div>
                                <strong>
                                    Demo payment
                                </strong>

                                <p>
                                    This project demonstrates
                                    the donation flow without
                                    processing real payments.
                                </p>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="button-primary form-submit"
                        >
                            Confirm donation →
                        </button>

                        <button
                            type="button"
                            className="back-button"
                            onClick={() =>
                                navigate("/donate")
                            }
                        >
                            ← Change amount
                        </button>
                    </form>

                </section>

            </main>

            <Footer />
        </>
    );
}

export default DonationDetails;