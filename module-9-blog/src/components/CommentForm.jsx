import { useState } from "react";

function CommentForm( {onAddComment, username} ) {
    const [comment, setComment] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        // Reject empty comments.
        if (!comment.trim()) {
            return;
        }

        const success = await onAddComment({
            author: username,
            text: comment.trim()
        });

        // Clear the form fields
        if (success) {
            setComment("");
        }

    }

    return (
        <form className="comment-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="comment">Comment</label>
                <textarea
                    id="comment"
                    name="comment"
                    placeholder="Enter your comment"
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    required
                ></textarea>
            </div>
            <button type="submit">Add Comment</button>
        </form>
    );
}

export default CommentForm;