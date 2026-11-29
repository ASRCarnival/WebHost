/* Part 1, Step 3: Create a protected route component that checks the authentication status. */
import { Navigate} from "react-router";
import useAuth from "../context/useAuth.js";

// Control access to protected pages.
function ProtectedRoute({ children }) {

    // Get the authentication status from the context.
    const { isAuthenticated } = useAuth();

    // Redirect to the login page if the user is not authenticated.
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Display the protected content if the user is authenticated.
    return children;
}

export default ProtectedRoute;