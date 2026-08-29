import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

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
          maxWidth: "600px",
          width: "100%",
          background: "white",
          padding: "50px 30px",
          borderRadius: "28px",
          textAlign: "center",
          boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
        }}
      >
        <div style={{ fontSize: "80px" }}>
          ✅
        </div>

        <h1
          style={{
            marginTop: "15px",
            fontSize: "38px",
            fontWeight: "900",
            color: "#d9468f",
          }}
        >
          Order Placed!
        </h1>

        <p
          style={{
            marginTop: "15px",
            fontSize: "18px",
            lineHeight: "1.6",
            fontWeight: "700",
            color: "#6f5663",
          }}
        >
          Thank you for shopping with GlowKart.
          Your order has been placed successfully.
        </p>

        <div
          style={{
            marginTop: "25px",
            padding: "18px",
            borderRadius: "16px",
            background: "#fff0f7",
            fontWeight: "800",
          }}
        >
          📦 Estimated delivery: 2–5 working days
        </div>

        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: "28px",
            width: "100%",
            padding: "16px",
            border: "none",
            borderRadius: "16px",
            background:
              "linear-gradient(90deg, #ff6fa9, #d66cff)",
            color: "white",
            fontSize: "18px",
            fontWeight: "900",
            cursor: "pointer",
          }}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;