import { useState } from "react";
import Login from "./authentication/Login";
import Home from "./components/posts/Home";

export default function App() {
  const [user, setUser] = useState(null);

  // Essa função é passada para o Login
  const handleLogin = (userData) => {
    setUser(userData); // agora o Home vai aparecer
  };

  return (
    <>
      {user ? (
        <Home user={user} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </>
  );
}
