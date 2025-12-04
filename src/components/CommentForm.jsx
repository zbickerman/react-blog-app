import React, { useState } from "react";

function CommentForm({ postId, onAdd }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !text.trim()) {
      setError("Please fill out all fields.");
      return;
    }

    const newComment = {
      postId,
      name: name.trim(),
      body: text.trim(),
      email: `${name.replace(" ", ".")}@example.com`,
    };

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}/comments`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newComment),
        }
      );

      if (!response.ok) throw new Error("Failed to post comment");

      const data = await response.json();
      onAdd(data); // Update comment list in parent component
      setName("");
      setText("");
      setError("");
    } catch (err) {
      console.error(err);
      setError("Error posting comment. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: 10 }}>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div className="form-field">
        <label>Name</label>
        <input
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
      </div>
      <div className="form-field">
        <label>Comment</label>
        <textarea
          className="textarea"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a comment"
          rows={4}
        />
      </div>
      <button type="submit" className="submit-button">
        Submit
      </button>
    </form>
  );
}

export default CommentForm;

