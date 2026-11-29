import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import BlogPost from "../components/BlogPost";
import CommentSection from "../components/CommentSection";

function IndividualPostPage() {
    // Recover the post ID from the URL.
    const { postId } = useParams();

    // Store each post recovered from the API.
    const [post, setPost] = useState(null);

    // Track the API request
    const [loading, setLoading] = useState(true);

    // Store the error message in the event API request fails.
    const [error, setError] = useState(null);

    // Store the user's information recovered from the API.
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function fetchPost() {
            try {
                setLoading(true);
                setError(null);
                setPost(null);
                setUser(null);
                
                // Recover the individual post from the API.
                const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
            
                // Check the API request status.
                if (!response.ok) {
                    throw new Error("Failed to fetch blog post");
                }

                // Check the existence of the requested post.
                const data = await response.json();
                if (!data.id) {
                    setPost(null);
                    return;
                }

                setPost(data);

                // Recover the user's information from the API.
                const userResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`);
                if (!userResponse.ok) {
                    throw new Error("Failed to fetch user information");
                }

                const userData = await userResponse.json();
                setUser(userData);
            } catch (error) {
                console.error("Error fetching post:", error);
                setError("Sorry unable to load blog post. Please try again.");
                setPost(null);
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        fetchPost();
    }, [postId]);


    // Display a loading message while the request is in progress.
    if (loading) {
        return <p>Loading...</p>;
    }

    // Display a error meessage if the request fails.
    if (error) {
        return <p className="error-message">{error}</p>;
    }


    if (!post || !post.id) {
        return (
            <section className="individual-post-page">
                <h1>Post Not Found</h1>
                <Link to="/posts" className="return-posts-button">
                    Return to Blog Posts
                </Link>
            </section>
        );
    }

    return (
        <section className="individual-post-page">
            <BlogPost post={post} />

            {user && (
                <div className="post-author">
                    <h2>About the Author</h2>
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                </div>
            )}
            <CommentSection postId={post.id} />
            <Link to="/posts" className="return-posts-button">
                Return to Blog Posts
            </Link>
        </section>
    );
}

export default IndividualPostPage;