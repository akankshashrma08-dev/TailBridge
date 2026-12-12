import Navbar from "../Navbar";
import Footer from "../Footer";
import { usePets } from "../context/PetContext";

const stages = ["Submitted", "Under Review", "Approved", "Completed"];
function MyApplications() {
    const { applications } = usePets();
    const user = JSON.parse(localStorage.getItem("tailbridgeUser") || "{}");
    const mine = applications.filter(app => !user.email || app.email?.toLowerCase() === user.email.toLowerCase());
    return <><Navbar /><main className="workflow-page"><p className="eyebrow">YOUR ADOPTION JOURNEY</p><h1>My <span>Applications</span></h1><p>Track the progress of your adoption requests here.</p>
        {mine.length === 0 ? <div className="workflow-empty"><h2>No applications yet</h2><p>When you apply for a pet, your application status will appear here.</p><a className="button-primary" href="/adopt">Explore pets</a></div> : mine.map(app => {
            const activeIndex = stages.indexOf(app.status);
            return <article className="application-card" key={app.id}>
                <div className="application-card-heading"><div><span className="eyebrow">{app.id}</span><h2>{app.petName}</h2><p>Applicant: {app.name}</p></div><span className="application-status">{app.status}</span></div>
                <div className="status-track">{stages.map((stage, index) => <div className={`status-step ${index <= activeIndex ? "is-done" : ""} ${index === activeIndex ? "is-current" : ""}`} key={stage}><span className="status-dot">{index < activeIndex ? "✓" : index + 1}</span><span>{stage}</span></div>)}</div>
                <p className="status-note">{app.status === "Submitted" ? "Your application has been received and is waiting for admin review." : app.status === "Under Review" ? "The admin is currently reviewing your application." : app.status === "Approved" ? "Your application has been approved. The team will contact you with next steps." : "Your adoption process has been marked as completed."}</p>
                <details><summary>Application details and status history</summary><p>Email: {app.email} · Phone: {app.phone}</p><ol>{app.history.map((item, index) => <li key={`${item.status}-${index}`}>{item.status} — {new Date(item.date).toLocaleString()}</li>)}</ol></details>
            </article>;
        })}
    </main><Footer /></>;
}
export default MyApplications;
