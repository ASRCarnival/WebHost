import { Link, useNavigate } from "react-router";
import  useAuth from "../context/useAuth.js";
import AlexLogo from "../assets/AlexLogo.png";

function Navbar() {
    // Retrieve authentication information and functions.
    const { isAuthenticated, logout } = useAuth();

    const navigate = useNavigate();

    // Log out the user & return to homepage.
    function handleLogout() {
        logout();
        navigate("/", { replace: true});
    }

    return (
         <header className="navbar">
            <Link className="brand" to="/">
                <img
                    className="brand-logo"
                    src={AlexLogo}
                    alt="Alex Logo"
                />
                <span>AegisBlog</span>
            </Link>

            <nav aria-label="Main Hub Navigation">
                <Link to="/">Home</Link>
                <Link to="/posts">Blog</Link>
                <Link to="/contact">Contact</Link>

                {isAuthenticated ? (
                    <button type="button" onClick={handleLogout}>
                        Logout
                    </button>
                ) : (
                    <Link to="/login">Login</Link>
                )}
            </nav>
        </header>
    );
}

export default Navbar;