import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const ADMIN_EMAIL = "admin@tailbridge.org";
const ADMIN_PASSWORD = "Admin@123";
function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(location.state?.registered ? "Registration successful. Please log in." : "");
    const handleSubmit = event => {
        event.preventDefault();
        if (!/^\S+@gmail\.com$/i.test(email.trim()) && email.trim().toLowerCase() !== ADMIN_EMAIL) { setError("Use your registered Gmail address (name@gmail.com)."); return; }
        if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            localStorage.setItem("tailbridgeDemoAdmin", "true");
            localStorage.removeItem("tailbridgeLoggedIn");
            setError(""); navigate("/admin"); return;
        }
        const user = JSON.parse(localStorage.getItem("tailbridgeUser") || "null");
        if (!user || user.email?.toLowerCase() !== email.trim().toLowerCase() || user.password !== password) { setError("Email or password is incorrect. Please register first if you are a new user."); return; }
        localStorage.setItem("tailbridgeLoggedIn", "true");
        localStorage.setItem("tailbridgeDemoAdmin", "false");
        setError(""); navigate("/");
    };
    return <><Navbar /><main className="auth-page"><div className="auth-card"><div className="auth-icon">🐾</div><div className="eyebrow">WELCOME BACK</div><h1>Sign in to <span>TailBridge.</span></h1><p className="auth-description">Continue your journey of helping animals find loving homes.</p>
        <form className="main-form" onSubmit={handleSubmit}><label>Email<input type="email" value={email} onChange={event => setEmail(event.target.value)} required placeholder="you@gmail.com" /></label><label>Password<input type="password" value={password} onChange={event => setPassword(event.target.value)} required placeholder="Enter your password" /></label>
            {error && <p className={error.startsWith("Registration") ? "form-success" : "form-error"} role="status">{error}</p>}
            <button type="submit" className="button-primary form-submit">Login →</button>
        </form><p className="auth-switch">Don't have an account? <Link to="/register">Create one</Link></p>
        <div className="demo-admin-note"><strong>Demo admin login</strong><br />Email: admin@tailbridge.org<br />Password: Admin@123</div>
    </div></main><Footer /></>;
}
export default Login;
