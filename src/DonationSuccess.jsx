import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function DonationSuccess() {
    const donation = JSON.parse(
        localStorage.getItem("tailbridgeLastDonation") || "null"
    );

    return (
        <>
            <Navbar />

            <main className="success-page">
                <section className="success-card">
                    <div className="success-icon">❤️</div>

                    <div className="eyebrow">
                        DONATION COMPLETE
                    </div>

                    <h1>
                        Thank you for
                        <span> making a difference.</span>
                    </h1>

                    <p>
                        Your support helps TailBridge provide care,
                        safety and better opportunities for rescued
                        animals.
                    </p>

                    {donation && (
                        <div className="donation-receipt">
                            <div>
                                <span>Donor</span>
                                <strong>{donation.donorName}</strong>
                            </div>

                            <div>
                                <span>Amount</span>
                                <strong>
                                    ₹
                                    {Number(
                                        donation.amount
                                    ).toLocaleString("en-IN")}
                                </strong>
                            </div>

                            <div>
                                <span>Type</span>
                                <strong>
                                    {donation.frequency === "monthly"
                                        ? "Monthly"
                                        : "One-time"}
                                </strong>
                            </div>

                            <div>
                                <span>Email</span>
                                <strong>{donation.donorEmail}</strong>
                            </div>
                        </div>
                    )}

                    <div className="success-actions">
                        <Link
                            to="/"
                            className="button-primary"
                        >
                            Back to home →
                        </Link>

                        <Link
                            to="/stories"
                            className="button-secondary"
                        >
                            Read happy stories
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}

export default DonationSuccess;