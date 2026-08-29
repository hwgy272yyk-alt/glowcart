import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState(() =>
    JSON.parse(localStorage.getItem("glowkartOrders") || "[]")
  );

  const isAdmin =
    localStorage.getItem("glowkartAdmin") === "true";

  if (!isAdmin) {
    navigate("/admin-login");
    return null;
  }

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.orderId === orderId
        ? { ...order, status: newStatus }
        : order
    );

    setOrders(updatedOrders);

    localStorage.setItem(
      "glowkartOrders",
      JSON.stringify(updatedOrders)
    );
  };

  const deleteOrder = (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this order?"
    );

    if (!confirmed) {
      return;
    }

    const updatedOrders = orders.filter(
      (order) => order.orderId !== orderId
    );

    setOrders(updatedOrders);

    localStorage.setItem(
      "glowkartOrders",
      JSON.stringify(updatedOrders)
    );
  };

  const logout = () => {
    localStorage.removeItem("glowkartAdmin");
    navigate("/admin-login");
  };

  const getStatusColor = (status) => {
    if (status === "Delivered") {
      return "#1f9d63";
    }

    if (status === "Out for Delivery") {
      return "#e58a00";
    }

    return "#d9468f";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff7fb",
        padding: "30px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "40px",
              fontWeight: "900",
              color: "#d9468f",
            }}
          >
            GlowKart Admin
          </h1>

          <p
            style={{
              marginTop: "6px",
              fontWeight: "700",
              color: "#765568",
            }}
          >
            Order Management
          </p>
        </div>

        <button
          onClick={logout}
          style={{
            border: "none",
            padding: "13px 22px",
            borderRadius: "14px",
            background: "#d9468f",
            color: "white",
            fontWeight: "900",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          marginTop: "30px",
          background: "white",
          borderRadius: "22px",
          padding: "22px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.10)",
        }}
      >
        <h2
          style={{
            fontSize: "26px",
            fontWeight: "900",
          }}
        >
          Total Orders: {orders.length}
        </h2>
      </div>

      {orders.length === 0 ? (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "40px",
            borderRadius: "22px",
            textAlign: "center",
            fontSize: "20px",
            fontWeight: "800",
          }}
        >
          No orders have been placed yet.
        </div>
      ) : (
        <div
          style={{
            marginTop: "30px",
            display: "grid",
            gap: "20px",
          }}
        >
          {orders
            .slice()
            .reverse()
            .map((order) => (
              <div
                key={order.orderId}
                style={{
                  background: "white",
                  padding: "24px",
                  borderRadius: "22px",
                  boxShadow:
                    "0 6px 18px rgba(0,0,0,0.10)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "20px",
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: "22px",
                        fontWeight: "900",
                        color: "#d9468f",
                      }}
                    >
                      {order.orderId}
                    </h3>

                    <p style={{ marginTop: "10px" }}>
                      <strong>Customer:</strong>{" "}
                      {order.customerName}
                    </p>

                    <p style={{ marginTop: "6px" }}>
                      <strong>Phone:</strong>{" "}
                      {order.phone}
                    </p>

                    <p style={{ marginTop: "6px" }}>
                      <strong>Address:</strong>{" "}
                      {order.address}
                    </p>

                    <p style={{ marginTop: "6px" }}>
                      <strong>Date:</strong>{" "}
                      {order.orderDate}
                    </p>

                    <p style={{ marginTop: "6px" }}>
                      <strong>Payment:</strong>{" "}
                      {order.paymentMethod}
                    </p>
                  </div>

                  <div
                    style={{
                      minWidth: "220px",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "20px",
                        fontWeight: "900",
                      }}
                    >
                      Total: ৳ {order.total}
                    </p>

                    <div
                      style={{
                        marginTop: "12px",
                        display: "inline-block",
                        padding: "9px 14px",
                        borderRadius: "20px",
                        background: getStatusColor(
                          order.status
                        ),
                        color: "white",
                        fontWeight: "900",
                      }}
                    >
                      {order.status || "Pending"}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: "20px",
                    borderTop: "1px solid #eee",
                    paddingTop: "18px",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "18px",
                      fontWeight: "900",
                    }}
                  >
                    Products
                  </h4>

                  {order.products.map(
                    (product, index) => (
                      <div
                        key={index}
                        style={{
                          marginTop: "12px",
                          padding: "12px",
                          borderRadius: "14px",
                          background: "#fff7fb",
                        }}
                      >
                        <p
                          style={{
                            fontWeight: "800",
                          }}
                        >
                          {product.name}
                        </p>

                        <p
                          style={{
                            marginTop: "5px",
                            fontWeight: "700",
                            color: "#765568",
                          }}
                        >
                          Quantity: {product.quantity}
                        </p>

                        <p
                          style={{
                            marginTop: "5px",
                            fontWeight: "800",
                            color: "#d9468f",
                          }}
                        >
                          ৳{" "}
                          {product.price *
                            product.quantity}
                        </p>
                      </div>
                    )
                  )}
                </div>

                <div
                  style={{
                    marginTop: "22px",
                    paddingTop: "18px",
                    borderTop: "1px solid #eee",
                    display: "flex",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    onClick={() =>
                      updateOrderStatus(
                        order.orderId,
                        "Out for Delivery"
                      )
                    }
                    disabled={
                      order.status ===
                        "Out for Delivery" ||
                      order.status === "Delivered"
                    }
                    style={{
                      border: "none",
                      padding: "12px 18px",
                      borderRadius: "12px",
                      background:
                        order.status ===
                          "Out for Delivery" ||
                        order.status ===
                          "Delivered"
                          ? "#ddd"
                          : "#f4a340",
                      color:
                        order.status ===
                          "Out for Delivery" ||
                        order.status ===
                          "Delivered"
                          ? "#777"
                          : "white",
                      fontWeight: "900",
                      cursor:
                        order.status ===
                          "Out for Delivery" ||
                        order.status ===
                          "Delivered"
                          ? "not-allowed"
                          : "pointer",
                    }}
                  >
                    🚚 Out for Delivery
                  </button>

                  <button
                    onClick={() =>
                      updateOrderStatus(
                        order.orderId,
                        "Delivered"
                      )
                    }
                    disabled={
                      order.status === "Delivered"
                    }
                    style={{
                      border: "none",
                      padding: "12px 18px",
                      borderRadius: "12px",
                      background:
                        order.status === "Delivered"
                          ? "#ddd"
                          : "#1f9d63",
                      color:
                        order.status === "Delivered"
                          ? "#777"
                          : "white",
                      fontWeight: "900",
                      cursor:
                        order.status === "Delivered"
                          ? "not-allowed"
                          : "pointer",
                    }}
                  >
                    ✓ Delivered
                  </button>

                  <button
                    onClick={() =>
                      deleteOrder(order.orderId)
                    }
                    style={{
                      border: "none",
                      padding: "12px 18px",
                      borderRadius: "12px",
                      background: "#ffe0e7",
                      color: "#d9345c",
                      fontWeight: "900",
                      cursor: "pointer",
                    }}
                  >
                    🗑 Delete Order
                  </button>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default AdminOrders;