import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts") 
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setPosts(data.slice(0, 10));
        } else {
          console.error("Unexpected API format:", data);
          setPosts([]);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching posts:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading posts...</p>;

  return (
    <div className="content">
      {posts.map((p) => (
        <article key={p.id} className="post-card">
          <h2>{p.title}</h2>
          <div className="post-meta">Post #{p.id}</div>
          <p>{p.body.substring(0, 100)}...</p>
          <div style={{ marginTop: 10 }}>
            <Link
              to={`/posts/${p.id}`}
              style={{ color: "var(--brand1)", fontWeight: 700 }}
            >
              Read more →
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export default BlogPostsPage;

