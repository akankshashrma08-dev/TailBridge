import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { usePets } from "../context/PetContext";

function AdoptionApplication() {
    const { petId } = useParams();
    const navigate = useNavigate();
    const { pets, addApplication } = usePets();
    const pet = pets.find(item => String(item.id) === petId);
    const savedUser = JSON.parse(localStorage.getItem("tailbridgeUser") || "{}");
    const [form, setForm] = useState({
        name: savedUser.name || "", email: savedUser.email || "", phone: "",
        city: "", homeType: "", experience: "", reason: ""
    });
    const [error, setError] = useState("");

    if (!pet) return <><Navbar /><main className="workflow-page"><h1>Pet not found</h1><button onClick={() => navigate("/adopt")}>Back to Adopt</button></main><Footer /></>;

    const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
    const submit = event => {
        event.preventDefault();
        if (!/^\S+@gmail\.com$/i.test(form.email.trim())) {
            setError("Please enter a valid Gmail address ending in @gmail.com.");
            return;
        }
        if (!/^\d{10}$/.test(form.phone.trim())) {
            setError("Enter a 10-digit phone number.");
            return;
        }
        addApplication({ ...form, petId: pet.id, petName: pet.name });
        navigate("/applications");
    };

    return <><Navbar /><main className="workflow-page">
        <p className="eyebrow">ADOPTION APPLICATION</p><h1>Tell us about <span>{pet.name}.</span></h1>
        <p>Complete this simple form to submit your interest. The TailBridge admin can review your application and update its status.</p>
        <form className="workflow-form" onSubmit={submit}>
            <div className="form-row"><label>Full name<input name="name" value={form.name} onChange={change} required /></label><label>Gmail address<input name="email" type="email" value={form.email} onChange={change} required placeholder="name@gmail.com" /></label></div>
            <div className="form-row"><label>Phone number<input name="phone" value={form.phone} onChange={change} required inputMode="numeric" maxLength="10" placeholder="10-digit number" /></label><label>City<input name="city" value={form.city} onChange={change} required /></label></div>
            <label>Type of home<select name="homeType" value={form.homeType} onChange={change} required><option value="">Select one</option><option>Apartment</option><option>Independent house</option><option>Farmhouse</option></select></label>
            <label>Have you cared for a pet before?<select name="experience" value={form.experience} onChange={change} required><option value="">Select one</option><option>Yes</option><option>No, this will be my first pet</option></select></label>
            <label>Why would you like to adopt {pet.name}?<textarea name="reason" rows="4" value={form.reason} onChange={change} required /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button-primary form-submit" type="submit">Submit application →</button>
        </form>
    </main><Footer /></>;
}
export default AdoptionApplication;
