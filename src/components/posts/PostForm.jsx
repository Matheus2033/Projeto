import { useState } from "react";

export default function PostForm({ addPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    addPost(title, content);
    setTitle("");
    setContent("");
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        backgroundColor: "#fff",
        padding: "20px",
        borderRadius: "8px",
        marginBottom: "20px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          padding: "12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "14px",
          backgroundColor: "#fff",
          color: "#000",
          outline: "none",
          width: "100%"
        }}
      />
      <textarea
        placeholder="Conteúdo"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{
          padding: "12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          fontSize: "14px",
          backgroundColor: "#fff",
          color: "#000",
          outline: "none",
          resize: "vertical",
          width: "100%",
          minHeight: "80px"
        }}
      />
      <button
        type="submit"
        style={{
          padding: "12px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#3b5998",
          color: "#fff",
          fontWeight: "700",
          fontSize: "14px",
          cursor: "pointer"
        }}
      >
        Publicar
      </button>
    </form>
  );
}
