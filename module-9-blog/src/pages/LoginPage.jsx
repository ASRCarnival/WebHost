/* Part 1, Step 1: Providing the Login Form */
import { useState} from "react";
import { useNavigate, Navigate } from "react-router";
import useAuth from "../context/useAuth.js";

function LoginPage() {

    // Store the login form information.
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    // Access the authentication context and navigation function.
    const { isAuthenticated, login } = useAuth();
    const navigate = useNavigate();

    // Redirect to the home page if the user is already authenticated.
    if (isAuthenticated) {
        return <Navigate to="/posts" replace />;
    }

    // Process the login form submission.
    const handleSubmit = (e) => {
        e.preventDefault();
        setError(""); // Clear any previous error messages.

        // Check that both username and password are provided.
        if (!username.trim() || !password) {
            setError("Please enter both username and password.");
            return;
        }

        // Attempt to log in the user with the provided credentials.
        const success = login(username.trim(), password);

        if (success) {
            navigate("/posts", { replace: true });
        } else {
            setError("Invalid username or password.");
        }
    }

    return (
        <section className="login-page">
            <div className="login-container">
                <h1>Welcome Back</h1>

                <p>Log in to Access AegisBlog and join our community!</p>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username:</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                        />
                    </div>

                    {error && (
                        <p className="error-message" role="alert">
                            {error}
                        </p>
                    )}

                    <button type="submit">
                        Login
                    </button>
                </form>
            </div>
        </section>
    );
}
export default LoginPage;