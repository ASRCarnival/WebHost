/* Part 1 UPDATE 02 - Fetch blog posts using FETCH.*/

import { useEffect, useState } from "react";
import { Link } from "react-router";
import BlogPost from "../components/BlogPost";

function BlogPostsPage() {
    // Store the blog posts recovered from the API.
    const [posts, setPosts] = useState([]);

    // Track the API request
    const [loading, setLoading] = useState(true);

    // Store an error message in the event API request fails.
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchPosts() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/posts");

                // Check if the response is successful.
                if (!response.ok) {
                    throw new Error("Failed to fetch blog posts");
                }

                // Convert the API response as JS data.
                const data = await response.json();
                setPosts(data);
            } catch (error) {
                console.error("Error fetching posts:", error);
                setError("Sorry unable to load blog posts. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        fetchPosts();
    }, []);

    // Display a loading message while the API request is in progress.
    if (loading) {
        return <p>Loading...</p>;
    }

    // Display an error message if the API request fails.
    if (error) {
        return <p className="error-message">{error}</p>;
    }


    return (
        <section className="blog-posts-page">
        <h1>Blog Posts</h1>

        <p>Welcome to the blog posts page! Where all of my latest posts are displayed.</p>
        <div className="blog-post-list">
            {posts.map((post) => (
                <div key={post.id}>
                    <BlogPost post={post} preview={true} />

                    <Link to={`/posts/${post.id}`}>
                        Read More
                    </Link>
                </div>
            ))}
        </div>
    </section>
    );
}

export default BlogPostsPage;