import { useState } from "react";

export default function Login({ onLogin }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;
    // Chama o onLogin passado pelo App
    onLogin({ name: trimmedName });
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#e0e0e0",
        margin: 0,
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          padding: "32px",
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          width: "360px",
          minWidth: "280px",
        }}
      >
        {/* Título */}
        <h1
          style={{
            margin: 0,
            fontSize: "18px",
            fontWeight: "700",
            color: "#000",
          }}
        >
          Welcome to CodeLeap network!
        </h1>

        {/* Texto secundário */}
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            color: "#666",
          }}
        >
          Please enter your username
        </p>

        {/* Input */}
        <input
          type="text"
          placeholder="John doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            fontSize: "14px",
            backgroundColor: "#fff",
            color: "#000",
            outline: "none",
          }}
        />

        {/* Botão alinhado à direita */}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            type="submit"
            disabled={!name.trim()}
            style={{
              width: "84px",
              height: "32px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: name.trim() ? "#5680f9" : "#c0c0c0",
              color: "#fff",
              fontWeight: "700",
              textTransform: "uppercase",
              fontSize: "13px",
              cursor: name.trim() ? "pointer" : "not-allowed",
            }}
          >
            ENTER
          </button>
        </div>
      </form>
    </div>
  );
}
