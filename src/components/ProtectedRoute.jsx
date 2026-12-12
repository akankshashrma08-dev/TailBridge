
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {
    const authorized =
        localStorage.getItem("tailbridgeDemoAdmin") === "true";

    return authorized
        ? <Outlet />
        : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
