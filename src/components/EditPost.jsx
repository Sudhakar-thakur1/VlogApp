import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getbyid, Update } from "../services/api";

function EditPost() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [post, setPost] = useState({
        title: "",
        content: "",
        author: ""
    });

    const [error, setError] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    // Fetch existing post
    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await getbyid(id);
                setPost(response.data);
            } catch (err) {
                console.error(err);
                setError("Failed to load post.");
            }
        };

        fetchPost();
    }, [id]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setPost({
            ...post,
            [name]: value
        });
    };

    // Update post
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError(null);
        setSubmitting(true);

        try {
            await Update(id, post);

            alert("Post updated successfully!");
            navigate("/");

        } catch (err) {
            console.error(err);
            setError("Failed to update post.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="container py-5">

            <div className="card shadow border-0 mx-auto"
                style={{ maxWidth: "600px" }}>

                <div className="card-header bg-dark text-white p-3">
                    <h3 className="mb-0">Edit Post</h3>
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
                                value={post.author}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="d-flex gap-2">

                            <button
                                type="submit"
                                className="btn btn-primary flex-grow-1"
                                disabled={submitting}
                            >
                                {submitting
                                    ? "Updating..."
                                    : "Update Post"}
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate("/")}
                                className="btn btn-secondary"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default EditPost;