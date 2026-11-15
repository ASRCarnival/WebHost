// Part 1 UPDATE 01 - BlogPost must accommodate both local and API data.

function BlogPost({ post, preview = false }) {
    // Must support both the previous local data and the upcoming API data.
    const content = post.body || post.content || "";

    // Content displayed Constraint for the Blog Posts Page.
    const displayContent = preview ? `${content.slice(0, 150)}${content.length > 150 ? "..." : ""}` : content;

    return (
        <article className="blog-post">
            <h2>{post.title}</h2>

            {/* Conditional rules to display author and date */}
            {(post.author || post.date) && (
                <p className="post-meta">
                    {post.author && `By ${post.author}`}
                    {post.author && post.date && " | "}
                    {post.date && `Published on ${post.date}`}
                </p>
            )}

            <p>{displayContent}</p>
        </article>
    );
}

export default BlogPost;