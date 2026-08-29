import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout({ cart, setCart }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    area: "",
    city: "",
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const delivery = cart.length > 0 ? 80 : 0;

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const placeOrder = () => {
  if (
    !form.name ||
    !form.phone ||
    !form.address ||
    !form.area ||
    !form.city
  ) {
    alert("Please fill in all delivery information.");
    return;
  }

  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  const groupedProducts = cart.reduce((acc, item) => {
    const existing = acc.find(
      (product) => product.id === item.id
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      acc.push({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: 1,
      });
    }

    return acc;
  }, []);

  const subtotal = groupedProducts.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const deliveryCharge = 80;

  const newOrder = {
    orderId: `GK${Date.now()}`,
    customerName: form.name,
    phone: form.phone,
    address: `${form.address}, ${form.area}, ${form.city}`,
    products: groupedProducts,
    subtotal: subtotal,
    deliveryCharge: deliveryCharge,
    total: subtotal + deliveryCharge,
    paymentMethod: "Cash on Delivery",
    status: "Pending",
    orderDate: new Date().toLocaleString(),
  };

  const existingOrders = JSON.parse(
    localStorage.getItem("glowkartOrders") || "[]"
  );

  existingOrders.push(newOrder);

  localStorage.setItem(
    "glowkartOrders",
    JSON.stringify(existingOrders)
  );

  setCart([]);
  navigate("/order-success");
};

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff7fb",
        padding: "30px",
      }}
    >
      <button
        onClick={() => navigate("/cart")}
        style={{
          border: "none",
          background: "#d9468f",
          color: "white",
          padding: "13px 22px",
          borderRadius: "14px",
          fontWeight: "900",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        ← Back to Cart
      </button>

      <h1
        style={{
          marginTop: "25px",
          fontSize: "40px",
          fontWeight: "900",
          color: "#d9468f",
        }}
      >
        ✨ Checkout
      </h1>

      <p
        style={{
          marginTop: "8px",
          fontSize: "18px",
          fontWeight: "700",
          color: "#76475f",
        }}
      >
        Enter your delivery information
      </p>

      <div
        style={{
          marginTop: "30px",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.4fr) minmax(300px, 0.8fr)",
          gap: "28px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "28px",
            borderRadius: "24px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.10)",
          }}
        >
          <h2
            style={{
              fontSize: "27px",
              fontWeight: "900",
              marginBottom: "22px",
            }}
          >
            Delivery Details
          </h2>

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            style={inputStyle}
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            style={inputStyle}
          />

          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Full Delivery Address"
            style={{
              ...inputStyle,
              height: "120px",
              resize: "vertical",
              paddingTop: "16px",
            }}
          />

          <input
            name="area"
            value={form.area}
            onChange={handleChange}
            placeholder="Area"
            style={inputStyle}
          />

          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="City"
            style={inputStyle}
          />
        </div>

        <div
          style={{
            background: "white",
            padding: "28px",
            borderRadius: "24px",
            boxShadow: "0 6px 18px rgba(0,0,0,0.10)",
            height: "fit-content",
          }}
        >
          <h2
            style={{
              fontSize: "27px",
              fontWeight: "900",
            }}
          >
            Order Summary
          </h2>

          <div
            style={{
              marginTop: "20px",
              display: "flex",
              justifyContent: "space-between",
              fontWeight: "800",
              fontSize: "17px",
            }}
          >
            <span>Items</span>
            <span>{cart.length}</span>
          </div>

          <div
            style={{
              marginTop: "14px",
              display: "flex",
              justifyContent: "space-between",
              fontWeight: "800",
              fontSize: "17px",
            }}
          >
            <span>Subtotal</span>
            <span>৳ {total}</span>
          </div>

          <div
            style={{
              marginTop: "14px",
              display: "flex",
              justifyContent: "space-between",
              fontWeight: "800",
              fontSize: "17px",
            }}
          >
            <span>Delivery</span>
            <span>৳ {delivery}</span>
          </div>

          <hr
            style={{
              margin: "20px 0",
              border: "none",
              borderTop: "1px solid #ddd",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              color: "#d9468f",
              fontWeight: "900",
              fontSize: "26px",
            }}
          >
            <span>Total</span>
            <span>৳ {total + delivery}</span>
          </div>

          <button
            onClick={placeOrder}
            style={{
              width: "100%",
              marginTop: "25px",
              padding: "17px",
              border: "none",
              borderRadius: "16px",
              background:
                "linear-gradient(90deg, #ff6fa9, #d66cff)",
              color: "white",
              fontSize: "19px",
              fontWeight: "900",
              cursor: "pointer",
            }}
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  height: "56px",
  marginBottom: "16px",
  padding: "0 16px",
  border: "2px solid #f0c5d9",
  borderRadius: "14px",
  fontSize: "16px",
  fontWeight: "700",
  outline: "none",
  background: "#fffafd",
};

export default Checkout;