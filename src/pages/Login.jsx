import { useState } from "react";
import { loginAdmin } from "../firebase/Auth.js";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await loginAdmin(email, password);

      console.log("LOGIN SUCCESS");
      navigate("/dashboard");
    } catch (error) {
      console.log("ERROR CODE:", error.code);
      console.log("ERROR MESSAGE:", error.message);

      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded shadow w-96"
      >
        <h2 className="text-2xl mb-4 font-bold text-center">Admin Login</h2>

        <input
          className="w-full border p-2 mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full border p-2 mb-4"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-black font-bold text-white py-2 cursor-pointer rounded">
          Login
        </button>
      </form>
    </div>
  );
}
