import React from 'react'
import PostList from "../components/PostList";
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container-fluid bg-light min-vh-100">

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark px-4 shadow">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          VlogApp
        </Link>

        <Link to="/create" className="btn btn-primary">
          + Create Post
        </Link>
      </nav>

      {/* Main Content */}
      <div className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          All Blog Posts
        </h2>

        <PostList />

      </div>
    </div>
  )
}

export default Home;

