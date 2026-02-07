import { useState } from "react";
import PostForm from "./PostForm.jsx";
import Post from "./Post.jsx";

export default function Home({ user }) {
  const [posts, setPosts] = useState([]);

  const addPost = (title, content) => {
    if (!title.trim() || !content.trim()) return;

    setPosts(prev => [
      {
        id: Date.now(),
        username: user?.name || "Guest",
        title: title.trim(),
        content: content.trim(),
        date: new Date().toLocaleString(),
      },
      ...prev,
    ]);
  };

  const editPost = (id, newTitle, newContent) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === id ? { ...p, title: newTitle, content: newContent } : p
      )
    );
  };

  const deletePost = (id) => {
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  return (
    // Tela inteira
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f2f5",
      }}
    >
      {/* DIV CENTRAL */}
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          backgroundColor: "#fff",
          borderRadius: "8px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: "#3b5998",
            color: "#fff",
            padding: "16px",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          CodeLeap
        </div>

        {/* Welcome */}
        <div
          style={{
            textAlign: "center",
            fontWeight: "bold",
            padding: "12px",
            borderBottom: "1px solid #ccc",
            color: "#000",
          }}
        >
          Bem-vindo(a) à CodeLeap Network, {user?.name}
        </div>

        {/* Form */}
        <div style={{ padding: "16px", borderBottom: "1px solid #ccc" }}>
          <PostForm addPost={addPost} />
        </div>

        {/* Posts */}
        <div
          style={{
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {posts.map(post => (
            <Post
              key={post.id}
              post={post}
              editPost={editPost}
              deletePost={deletePost}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
