import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleAdminLogin = () => {
    if (username === "admin" && password === "126") {
      localStorage.setItem("glowkartAdmin", "true");
      navigate("/admin/orders");
    } else {
      alert("Invalid admin username or password.");
    }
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
          maxWidth: "470px",
          background: "white",
          padding: "38px",
          borderRadius: "26px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "36px",
            fontWeight: "900",
            color: "#d9468f",
          }}
        >
          GlowKart Admin
        </h1>

        <p
          style={{
            textAlign: "center",
            marginTop: "8px",
            color: "#777",
            fontWeight: "700",
          }}
        >
          Business Owner Login
        </p>

        <input
          type="text"
          placeholder="Admin Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Admin Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          style={inputStyle}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              handleAdminLogin();
            }
          }}
        />

        <button
          onClick={handleAdminLogin}
          style={{
            width: "100%",
            marginTop: "18px",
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
          Admin Login
        </button>

        <button
          onClick={() => navigate("/login")}
          style={{
            width: "100%",
            marginTop: "16px",
            border: "none",
            background: "transparent",
            color: "#777",
            fontSize: "15px",
            fontWeight: "800",
            cursor: "pointer",
          }}
        >
          ← Back to Customer Login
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

export default AdminLogin;