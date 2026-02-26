import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      setUser({
        uid: userCredential.user.uid,
        email: userCredential.user.email
      });

      alert("Login successful ✅");

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h3>Login</h3>

      <input
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        name="password"
        autoComplete="current-password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button className="primary">Login</button>
    </form>
  );
}

export default Login;