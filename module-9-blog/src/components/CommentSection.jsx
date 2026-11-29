import { useEffect, useState } from "react";
import { Link } from "react-router";
import CommentList from "./CommentList";
import CommentForm from "./CommentForm";
import useAuth from "../context/useAuth.js";


function CommentSection({ postId }) {

    // Retrieve the authentication status from the context.
    const { isAuthenticated, user } = useAuth();

    // Store comments from API.
    const [comments, setComments] = useState([]);

    // Track API request.
    const [loading, setLoading] = useState(true);

    // Store an error message if the API request fails.
    const [error, setError] = useState(null);

    // Recover the comments from the API every time the post ID changes.
    useEffect(() => {
        async function fetchComments() {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch comments");
                }

                const data = await response.json();

                // Change API properties to the current CommentList Format.
                const formattedComments = data.map((comment) => ({
                    id: comment.id,
                    author: comment.name,
                    text: comment.body,
                    email: comment.email
                }));

                setComments(formattedComments);
            } catch (error) {
                console.error("Error fetching comments:", error);
                setError("Sorry unable to load comments. Please try again.");
                setComments([]);
            } finally {
                setLoading(false);
            }
        }

        fetchComments();
    }, [postId]);


    // Add a new comment to the API.
    async function handleAddComment(newComment) {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/comments", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    postId: Number(postId),
                    name: newComment.author,
                    body: newComment.text,
                    email: ""
                })
            });

            if (!response.ok) {
                throw new Error("Failed to add comment");
            }

            const comment = await response.json();
            
            const formattedComment = {
                id: comment.id,
                author: comment.name,
                text: comment.body,
                email: comment.email
            };
            setComments((prevComments) => [...prevComments, formattedComment]);
            return true;

        } catch (error) {
            console.error("Error adding comment:", error);
            setError("Failed to add comment. Please try again.");
            return false;
        }
    }

    return (
        <section id="comments" className="comment-section">
            <h2>Comments</h2>
            {loading && <p>Loading comments...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && 
                <>
                    {comments.length === 0 && <p>No comments yet.</p>}
                    <CommentList comments={comments} />
                </>
            }

            {isAuthenticated ? (
                <CommentForm
                    onAddComment={handleAddComment}
                    username={user.username}
                />
            ) : (
                <p className="login-prompt">
                    Reminder: You must be logged in to add a comment.
                    Please <Link to="/login">log in</Link> to participate in the discussion.
                </p>
            )}
        </section>
    );
}

export default CommentSection;
        