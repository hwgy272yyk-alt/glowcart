import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleLogin = () => {
    if (!form.email || !form.password) {
      alert("Please enter email and password.");
      return;
    }

    navigate("/checkout");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff7fb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          background: "white",
          padding: "38px",
          borderRadius: "26px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "38px",
            fontWeight: "900",
            color: "#d9468f",
          }}
        >
          GlowKart
        </h1>

        <h2
          style={{
            textAlign: "center",
            marginTop: "10px",
            fontSize: "27px",
            fontWeight: "900",
          }}
        >
          Welcome Back
        </h2>

        <p
          style={{
            textAlign: "center",
            marginTop: "7px",
            color: "#777",
            fontWeight: "700",
          }}
        >
          Login to continue shopping
        </p>

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email Address"
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          style={inputStyle}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            marginTop: "12px",
            padding: "16px",
            border: "none",
            borderRadius: "15px",
            background:
              "linear-gradient(90deg, #ff6fa9, #d66cff)",
            color: "white",
            fontSize: "18px",
            fontWeight: "900",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        <button
          onClick={() => navigate("/signup")}
          style={{
            width: "100%",
            marginTop: "12px",
            padding: "14px",
            border: "2px solid #d9468f",
            borderRadius: "15px",
            background: "white",
            color: "#d9468f",
            fontSize: "16px",
            fontWeight: "900",
            cursor: "pointer",
          }}
        >
          Create New Account
        </button>
        <button
  onClick={() => navigate("/admin-login")}
  style={{
    width: "100%",
    marginTop: "12px",
    padding: "14px",
    border: "2px solid #d9468f",
    borderRadius: "15px",
    background: "#fff0f7",
    color: "#d9468f",
    fontSize: "16px",
    fontWeight: "900",
    cursor: "pointer",
  }}
>
  Admin Login
</button>

        <button
          onClick={() => navigate("/")}
          style={{
            width: "100%",
            marginTop: "18px",
            border: "none",
            background: "transparent",
            color: "#777",
            fontWeight: "800",
            cursor: "pointer",
          }}
        >
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  height: "56px",
  marginTop: "18px",
  padding: "0 16px",
  border: "2px solid #f0c5d9",
  borderRadius: "14px",
  fontSize: "16px",
  fontWeight: "700",
  outline: "none",
};

export default Login;