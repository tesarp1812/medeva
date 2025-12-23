import React from "react";
import { Navigate, Outlet } from "react-router-dom";

interface ProtectedRouteProps {
    children?: React.ReactNode;
    role?: "admin" | "user"; // RBAC
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, role }) => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : null;

    // 1. Check if Logged In
    if (!token || !user || token === "null" || token === "undefined") {
        console.warn("Unauthorized access attempt. Redirecting to login.");
        localStorage.clear(); // Clear potentially bad state
        return <Navigate to="/login" replace />;
    }

    // 2. Check Role Access (if verified role is passed)
    if (role && user.role !== role) {
        // If user is not authorized for this specific route, 
        // maybe redirect to their allowed dashboard?
        // For now, redirect to dashboard or show unauthorized message (simple redirect is cleaner for test)
        return <Navigate to="/dashboard" replace />;
    }

    // 3. Optional: Verify Token with Backend (Async)
    // This catches cases where local storage has a token, but it's expired or server secret changed.
    React.useEffect(() => {
        if (token) {
            // We use a simple lightweight protected call to verify.
            // We'll import 'api' dynamically to avoid circular dependencies if any, or just fetch.
            // Using fetch to keep it isolated or assume 'api' is safe.
            // Actually, verify via api.get (which has the interceptor)
            import("../services/api").then(mod => {
                mod.default.get("/employees?limit=1").catch(() => {
                    // Interceptor handles redirect, so we just catch to prevent crash
                });
            });
        }
    }, [token]);

    // If children provided, render them, otherwise render Outlet for nested routes
    return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;
