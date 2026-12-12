
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { PetProvider } from "./context/PetContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./Home";
import NotFound from "./pages/NotFound";

const About = lazy(() => import("./About"));
const Adopt = lazy(() => import("./Adopt"));
const Foster = lazy(() => import("./Foster"));
const Donate = lazy(() => import("./Donate"));
const DonationDetails = lazy(() => import("./DonationDetails"));
const DonationSuccess = lazy(() => import("./DonationSuccess"));
const Stories = lazy(() => import("./Stories"));
const Contact = lazy(() => import("./Contact"));
const Login = lazy(() => import("./Login"));
const Register = lazy(() => import("./Register"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdoptionApplication = lazy(() => import("./pages/AdoptionApplication"));
const MyApplications = lazy(() => import("./pages/MyApplications"));

function App() {
    return (
        <PetProvider>
            <BrowserRouter>
                <Suspense
                    fallback={<p className="ce3-loading">Loading page...</p>}
                >
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/adopt" element={<Adopt />} />
                        <Route path="/foster" element={<Foster />} />
                        <Route path="/donate" element={<Donate />} />
                        <Route
                            path="/donate/details"
                            element={<DonationDetails />}
                        />
                        <Route
                            path="/donate/success"
                            element={<DonationSuccess />}
                        />
                        <Route path="/stories" element={<Stories />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/apply/:petId" element={<AdoptionApplication />} />
                        <Route path="/applications" element={<MyApplications />} />

                        <Route element={<ProtectedRoute />}>
                            <Route
                                path="/admin"
                                element={<AdminDashboard />}
                            />
                        </Route>

                        {/* 404 - Page Not Found */}
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Suspense>
            </BrowserRouter>
        </PetProvider>
    );
}

export default App;
