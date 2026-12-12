import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Register() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: "", email: "", phone: "", city: "", password: "", confirmPassword: "" });
    const [error, setError] = useState("");
    const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }));
    const handleSubmit = event => {
        event.preventDefault();
        if (!/^\S+@gmail\.com$/i.test(form.email.trim())) { setError("Please enter a valid Gmail address ending in @gmail.com."); return; }
        if (!/^\d{10}$/.test(form.phone.trim())) { setError("Phone number must contain exactly 10 digits."); return; }
        if (!/^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d\s]).{6,}$/.test(form.password)) { setError("Password must be at least 6 characters and include a letter, a number and a special character (for example @ or #)."); return; }
        if (form.password !== form.confirmPassword) { setError("Passwords do not match."); return; }
        localStorage.setItem("tailbridgeUser", JSON.stringify({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), city: form.city.trim(), password: form.password }));
        setError("");
        navigate("/login", { state: { registered: true } });
    };
    return <><Navbar /><main className="auth-page"><div className="auth-card auth-card-wide"><div className="auth-icon">❤️</div><div className="eyebrow">JOIN TAILBRIDGE</div><h1>Create your <span>account.</span></h1><p className="auth-description">A few details help us keep your adoption journey organised.</p>
        <form className="main-form" onSubmit={handleSubmit}>
            <label>Full name<input name="name" value={form.name} onChange={change} required minLength="2" placeholder="Your full name" /></label>
            <label>Gmail address<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@gmail.com" /></label>
            <div className="form-row"><label>Phone number<input name="phone" value={form.phone} onChange={change} required inputMode="numeric" maxLength="10" placeholder="10-digit number" /></label><label>City<input name="city" value={form.city} onChange={change} required placeholder="Your city" /></label></div>
            <label>Password<input name="password" type="password" value={form.password} onChange={change} required minLength="6" placeholder="At least 6 characters" /><small>Use a letter, a number and a special character such as @ or #.</small></label>
            <label>Confirm password<input name="confirmPassword" type="password" value={form.confirmPassword} onChange={change} required minLength="6" placeholder="Enter password again" /></label>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button type="submit" className="button-primary form-submit">Create account →</button>
        </form><p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p></div></main><Footer /></>;
}
export default Register;
