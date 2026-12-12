import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { usePets } from "./context/PetContext";

function Contact() {
    const { addStory } = usePets();
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", shareStory: false, storyTitle: "" });
    const [error, setError] = useState("");
    const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.type === "checkbox" ? event.target.checked : event.target.value }));
    const handleSubmit = event => {
        event.preventDefault();
        if (!/^\S+@gmail\.com$/i.test(form.email.trim())) { setError("Please use a valid Gmail address ending in @gmail.com."); return; }
        if (form.shareStory && (!form.storyTitle.trim() || !form.message.trim())) { setError("Add a story title and your experience before submitting."); return; }
        if (form.shareStory) addStory({ name: form.name, email: form.email, title: form.storyTitle, text: form.message });
        setError(""); setSubmitted(true);
    };
    return <><Navbar /><main className="inner-page">
        <section className="page-hero contact-hero"><div><div className="eyebrow">GET IN TOUCH</div><h1>We'd love to hear <span>from you.</span></h1><p>Have a question or a happy TailBridge experience to share? Send us a message.</p></div></section>
        <section className="contact-section"><div className="contact-information"><div className="eyebrow">CONTACT TAILBRIDGE</div><h2>Let's start a <span>conversation.</span></h2><p>Our team is here to help with adoption, fostering and supporting rescued animals.</p><div className="contact-details"><div><span>✉️</span><div><small>Email</small><strong>hello@tailbridge.org</strong></div></div><div><span>📞</span><div><small>Phone</small><strong>+91 98765 43210</strong></div></div><div><span>📍</span><div><small>Location</small><strong>India</strong></div></div></div></div>
        {submitted ? <div className="success-box"><div className="success-icon">❤️</div><h2>Thank you!</h2><p>{form.shareStory ? "Your story has been sent to the admin for approval. It will appear on Stories after it is approved." : "Your message has been submitted."}</p><button className="button-primary" onClick={() => { setForm({ name: "", email: "", subject: "", message: "", shareStory: false, storyTitle: "" }); setSubmitted(false); }}>Send another message</button></div> : <form className="main-form contact-form" onSubmit={handleSubmit}>
            <div className="form-row"><label>Your name<input name="name" value={form.name} onChange={change} required placeholder="Your name" /></label><label>Gmail address<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@gmail.com" /></label></div>
            <label>Subject<input name="subject" value={form.subject} onChange={change} required placeholder="How can we help?" /></label>
            <label>Message / Your experience<textarea name="message" rows="6" value={form.message} onChange={change} required placeholder="Write your message or share your adoption experience..." /></label>
            <label className="story-optin"><input name="shareStory" type="checkbox" checked={form.shareStory} onChange={change} /> I would like to share this experience publicly as a TailBridge story (admin approval required).</label>
            {form.shareStory && <label>Story title<input name="storyTitle" value={form.storyTitle} onChange={change} required placeholder="Give your story a title" /></label>}
            {error && <p className="form-error" role="alert">{error}</p>}<button type="submit" className="button-primary form-submit">Send message →</button>
        </form>}</section></main><Footer /></>;
}
export default Contact;
