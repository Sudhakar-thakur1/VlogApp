import { getAll, Delete } from "../services/api";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function PostList() {

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const res = await getAll();
      setPosts(res.data);
    } catch {
      setError("Failed to load posts.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {

    if (!window.confirm("Are you sure you want to delete?"))
      return;

    try {
      await Delete(id);
      setPosts((pre) => pre.filter((p) => p.id !== id));
    } catch {
      alert("Failed to delete post");
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  if (loading) {
    return <h5 className="text-center">Loading Posts...</h5>;
  }

  if (error) {
    return <p className="text-danger text-center">{error}</p>;
  }

  if (posts.length === 0) {
    return (
      <h5 className="text-center text-muted">
        No blog posts available. Create your first post!
      </h5>
    );
  }

  return (
    <div className="row g-4">

      {posts.map((post) => (

        <div className="col-md-6 col-lg-4" key={post.id}>

          <div className="card h-100 shadow-sm border-0">

            <div className="card-body d-flex flex-column">

              <h4 className="card-title fw-bold">
                {post.title}
              </h4>

              <p className="card-text text-secondary flex-grow-1">
                {post.content}
              </p>

              <p className="text-muted mb-3">
                <strong>By:</strong> {post.author}
              </p>

              <hr />

              <div className="d-flex justify-content-between">

                <Link
                  to={`/edit/${post.id}`}
                  className="btn btn-outline-primary btn-sm px-4"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(post.id)}
                  className="btn btn-outline-danger btn-sm px-4"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
}

export default PostList;