import { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    }
  };

  return (
    <div style={{ maxWidth: 380, margin: "80px auto", background: "#fff", padding: 28, borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
      <h2 style={{ marginTop: 0, marginBottom: 6 }}>
        {isSignUp ? "Create Shopkeeper Account" : "Shopkeeper Login"}
      </h2>
      <p style={{ marginTop: 0, color: "#6b7280", fontSize: 14 }}>
        Shop Stock Management System
      </p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password (min 6 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />
        {error && <div style={{ color: "#dc2626", fontSize: 13 }}>{error}</div>}
        <button type="submit">{isSignUp ? "Sign Up" : "Sign In"}</button>
      </form>

      <div style={{ marginTop: 14, textAlign: "center", fontSize: 13 }}>
        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
          style={{ background: "transparent", color: "#2563eb", padding: 4 }}
        >
          {isSignUp ? "Already have an account? Sign In" : "Need an account? Sign Up"}
        </button>
      </div>
    </div>
  );
}