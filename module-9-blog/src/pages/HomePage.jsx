import { Link } from 'react-router';
import useAuth from "../context/useAuth.js";

function HomePage() {
    // Retrieve the authentication status from the context.
    const { isAuthenticated, user } = useAuth();

    return (
        <section className="home-page">
            <div className="home-content">

                <h1>Welcome to AegisBlog</h1>

                <p>
                    Dwell into the world of AegisBlog, where you can explore a variety of posts and share your thoughts 
                    with our community. Whether you're here to read or contribute, there's something for everyone.
                </p>

                {isAuthenticated ? (
                    <>
                        <p>
                            Welcome back, {user.username}!
                        </p>

                        <Link to="/posts" className="home-button">
                            Explore Posts
                        </Link>
                    </>
                ) : (
                    <div className="home-actions">
                        <Link to="/login" className="home-button">
                            Login
                        </Link>

                        <Link to="/login" className="home-button second-button">
                            Explore Blog
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
export default HomePage;