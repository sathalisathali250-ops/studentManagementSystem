import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [state, setState] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    const backendUrl = "http://localhost:5000/login"; // Ensure this matches your backend URL

    if (state === "login") {
      try {
        const response = await fetch(`${backendUrl}/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
          localStorage.setItem("token", data.token); // Store JWT token

          // Role logic based on email domain
          if (email.endsWith("@student.com")) {
            localStorage.setItem("role", "student");
          } else if (email.endsWith("@admin.com")) {
            localStorage.setItem("role", "admin");
          } else {
            // Default fallback or strict check
            localStorage.setItem("role", "student");
          }

          navigate("/sms");
        } else {
          setError(data.message || "Login failed");
        }
      } catch (err) {
        setError("Network error. Please try again.");
      }
    } else {
      // Registration
      if (!email.endsWith("@student.com") && !email.endsWith("@admin.com")) {
        setError("Invalid email domain! Use @student.com or @admin.com");
        return;
      }

      try {
        const response = await fetch(`${backendUrl}/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json();

        if (response.ok) {
          alert("Account created successfully! Please login.");
          setState("login");
          setName("");
          setEmail("");
          setPassword("");
        } else {
          setError(data.message || "Registration failed");
        }
      } catch (err) {
        setError("Network error. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 p-8 w-80 sm:w-[352px] bg-white text-gray-500 rounded-lg shadow-xl border border-gray-200"
      >
        <p className="text-2xl font-medium text-center">
          <span className="text-indigo-500">User</span>{" "}
          {state === "login" ? "Login" : "Sign Up"}
        </p>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        {state === "register" && (
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Username</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your username"
              className="border rounded p-2"
              required
            />
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="border rounded p-2"
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="border rounded p-2"
            required
          />
        </div>

        <p className="text-sm text-center">
          {state === "register" ? (
            <>
              Already have account?{" "}
              <span
                onClick={() => { setState("login"); setError(""); }}
                className="text-indigo-500 cursor-pointer"
              >
                Click here
              </span>
            </>
          ) : (
            <>
              Create an account?{" "}
              <span
                onClick={() => { setState("register"); setError(""); }}
                className="text-indigo-500 cursor-pointer"
              >
                Click here
              </span>
            </>
          )}
        </p>

        <button
          type="submit"
          className="bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-md"
        >
          {state === "register" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
