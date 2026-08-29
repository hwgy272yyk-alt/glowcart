import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSignup = () => {
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.password ||
      !form.confirmPassword
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    localStorage.setItem(
      "glowkartUser",
      JSON.stringify({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      })
    );

    alert("Account created successfully!");
    navigate("/login");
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
          maxWidth: "500px",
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
          Create Account
        </h2>

        <p
          style={{
            textAlign: "center",
            marginTop: "7px",
            color: "#777",
            fontWeight: "700",
          }}
        >
          Join GlowKart and start shopping
        </p>

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email Address"
          style={inputStyle}
        />

        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone Number"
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

        <input
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm Password"
          style={inputStyle}
        />

        <button
          onClick={handleSignup}
          style={{
            width: "100%",
            marginTop: "14px",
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
          Create Account
        </button>

        <button
          onClick={() => navigate("/login")}
          style={{
            width: "100%",
            marginTop: "14px",
            border: "none",
            background: "transparent",
            color: "#d9468f",
            fontSize: "16px",
            fontWeight: "900",
            cursor: "pointer",
          }}
        >
          Already have an account? Login
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  height: "56px",
  marginTop: "16px",
  padding: "0 16px",
  border: "2px solid #f0c5d9",
  borderRadius: "14px",
  fontSize: "16px",
  fontWeight: "700",
  outline: "none",
};

export default Signup;