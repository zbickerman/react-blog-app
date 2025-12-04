import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function IndividualPostPage() {
  const { id } = useParams();
  const { user } = useAuth();

  // Post state from API
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // Comment state
  const [commentName, setCommentName] = useState("");
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState([]);

  // Fetch post from API
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  //Fetch for comments
  useEffect(() => {
  fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
    .then(res => res.json())
    .then(data => setComments(data))
    .catch(err => console.error(err));
}, [id]);


  function handleSubmit(e) {
  e.preventDefault();

  if (!commentName.trim() || !newComment.trim()) return;

  const newLocalComment = {
    name: commentName.trim(),
    text: newComment.trim()
  };

  setComments([...comments, newLocalComment]);

  setCommentName("");
  setNewComment("");
}


  if (loading)
    return (
      <div className="content">
        <p>Loading...</p>
      </div>
    );

  if (!post)
    return (
      <div className="content">
        <article className="post-card">
          <h1>Post Not Found</h1>
          <p>The post you are looking for does not exist.</p>
        </article>
      </div>
    );

  return (
    <div className="content">
      <article className="post-card">
        <h1>{post.title}</h1>
        <p>{post.body}</p>

        <h3>Comments</h3>

        {/* Only show form if logged in */}
        {user ? (
          <>
            <input
              className="input"
              type="text"
              placeholder="Your name"
              value={commentName}
              onChange={(e) => setCommentName(e.target.value)}
            />

            <textarea
              className="comment-box"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />

            <button className="submit-button" onClick={handleSubmit}>
              Submit
            </button>
          </>
        ) : (
          <p className="muted">You must be logged in to comment.</p>
        )}

       
        <ul className="comment-list">
          {comments.map((c, i) => (
          <li key={i} className="comment-item">
            <strong>{c.name}:</strong> {c.body || c.text}
          </li>
          ))}
        </ul>
      </article>
    </div>
  );
}

export default IndividualPostPage;
