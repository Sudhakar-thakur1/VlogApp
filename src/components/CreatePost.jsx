import { useState } from "react";
import { create } from "../services/api";

function CreatePost() {

    const [post, setPost] = useState({
        title: "",
        content: "",
        author: ""
    });

    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setPost({
            ...post,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError(null);
        setSubmitting(true);

        try {
            await create(post);

            alert("Post created successfully!");

            setPost({
                title: "",
                content: "",
                author: ""
            });

        } catch (err) {
            console.error(err);
            setError("Failed to create post. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container py-5">

            <div className="card shadow border-0 mx-auto"
                style={{ maxWidth: "600px" }}>

                <div className="card-header bg-primary text-white p-3">
                    <h3 className="mb-0">Create New Post</h3>
                </div>

                <div className="card-body p-4">

                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label className="form-label">Title</label>
                            <input
                                className="form-control"
                                type="text"
                                name="title"
                                placeholder="Enter Post Title"
                                value={post.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Content</label>
                            <textarea
                                className="form-control"
                                name="content"
                                rows="5"
                                placeholder="Enter Post Content"
                                value={post.content}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label">Author</label>
                            <input
                                className="form-control"
                                type="text"
                                name="author"
                                placeholder="Enter Author Name"
                                value={post.author}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={submitting}
                        >
                            {submitting
                                ? "Publishing..."
                                : "Publish Post"}
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default CreatePost;