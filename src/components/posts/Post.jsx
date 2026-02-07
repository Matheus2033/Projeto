import { useState } from "react";

export default function Post({ post, currentUser, editPost, deletePost }) {
  const [editing, setEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(post.title);
  const [newContent, setNewContent] = useState(post.content);

  const handleSave = () => {
    editPost(post.id, newTitle, newContent);
    setEditing(false);
  };

  return (
    <div style={{
      backgroundColor: "#fff",
      padding: "16px",
      marginBottom: "10px",
      borderRadius: "8px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
    }}>
      {editing ? (
        <>
          <input
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
          />
          <textarea
            value={newContent}
            onChange={e => setNewContent(e.target.value)}
            style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
          />
          <button onClick={handleSave} style={{ marginRight: "8px" }}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <small>By {post.username} at {post.date}</small>
          <div style={{ marginTop: "10px" }}>
            {post.username === currentUser && (
              <>
                <button onClick={() => setEditing(true)} style={{ marginRight: "8px" }}>Edit</button>
                <button onClick={() => deletePost(post.id)}>Delete</button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
