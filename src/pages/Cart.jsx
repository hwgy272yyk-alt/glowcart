import { useNavigate } from "react-router-dom";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();

  const groupedCart = cart.reduce((acc, item) => {
    const existing = acc.find((product) => product.id === item.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      acc.push({
        ...item,
        quantity: 1,
      });
    }

    return acc;
  }, []);

  const increaseQuantity = (item) => {
    setCart((prevCart) => [...prevCart, item]);
  };

  const decreaseQuantity = (itemId) => {
    setCart((prevCart) => {
      const index = prevCart.findIndex((item) => item.id === itemId);

      if (index === -1) {
        return prevCart;
      }

      const newCart = [...prevCart];
      newCart.splice(index, 1);

      return newCart;
    });
  };

  const removeItem = (itemId) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== itemId)
    );
  };

  const total = groupedCart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff7fb",
        padding: "30px",
      }}
    >
      <button
        onClick={() => navigate("/")}
        style={{
          border: "none",
          background: "#d9468f",
          color: "white",
          padding: "13px 22px",
          borderRadius: "14px",
          fontWeight: "900",
          fontSize: "16px",
          cursor: "pointer",
          marginBottom: "25px",
        }}
      >
        ← Back to Home
      </button>

      <h1
        style={{
          fontSize: "40px",
          fontWeight: "900",
          color: "#d9468f",
        }}
      >
        🛒 Your Cart
      </h1>

      <p
        style={{
          marginTop: "8px",
          fontSize: "18px",
          fontWeight: "700",
          color: "#76475f",
        }}
      >
        {cart.length} item(s) in your cart
      </p>

      {groupedCart.length === 0 ? (
        <div
          style={{
            marginTop: "50px",
            background: "white",
            padding: "45px",
            borderRadius: "24px",
            textAlign: "center",
            boxShadow: "0 5px 18px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ fontSize: "55px" }}>
            🛍️
          </div>

          <h2
            style={{
              marginTop: "15px",
              fontSize: "28px",
              fontWeight: "900",
              color: "#d9468f",
            }}
          >
            Your cart is empty
          </h2>

          <p
            style={{
              marginTop: "8px",
              fontSize: "16px",
              fontWeight: "700",
              color: "#777",
            }}
          >
            Add some beauty favorites to your cart.
          </p>

          <button
            onClick={() => navigate("/")}
            style={{
              marginTop: "20px",
              border: "none",
              borderRadius: "14px",
              padding: "14px 24px",
              background:
                "linear-gradient(90deg, #ff6fa9, #d66cff)",
              color: "white",
              fontSize: "16px",
              fontWeight: "900",
              cursor: "pointer",
            }}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          <div
            style={{
              marginTop: "30px",
              display: "grid",
              gap: "20px",
            }}
          >
            {groupedCart.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "white",
                  borderRadius: "24px",
                  padding: "18px",
                  display: "flex",
                  alignItems: "center",
                  gap: "22px",
                  boxShadow:
                    "0 6px 18px rgba(0,0,0,0.10)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "130px",
                    height: "130px",
                    objectFit: "contain",
                    borderRadius: "18px",
                    background: "#fff9fc",
                  }}
                />

                <div
                  style={{
                    flex: 1,
                  }}
                >
                  <h3
                    style={{
                      fontSize: "21px",
                      fontWeight: "900",
                      color: "#292029",
                    }}
                  >
                    {item.name}
                  </h3>

                  <p
                    style={{
                      marginTop: "8px",
                      fontSize: "21px",
                      fontWeight: "900",
                      color: "#df3f8d",
                    }}
                  >
                    ৳ {item.price}
                  </p>

                  <div
                    style={{
                      marginTop: "15px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                      style={{
                        width: "38px",
                        height: "38px",
                        border: "none",
                        borderRadius: "10px",
                        background: "#f4d7e6",
                        color: "#b83280",
                        fontSize: "22px",
                        fontWeight: "900",
                        cursor: "pointer",
                      }}
                    >
                      −
                    </button>

                    <span
                      style={{
                        minWidth: "35px",
                        textAlign: "center",
                        fontSize: "18px",
                        fontWeight: "900",
                      }}
                    >
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(item)
                      }
                      style={{
                        width: "38px",
                        height: "38px",
                        border: "none",
                        borderRadius: "10px",
                        background: "#ffd4e7",
                        color: "#b83280",
                        fontSize: "22px",
                        fontWeight: "900",
                        cursor: "pointer",
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div
                  style={{
                    textAlign: "right",
                  }}
                >
                  <p
                    style={{
                      fontSize: "18px",
                      fontWeight: "900",
                      color: "#333",
                    }}
                  >
                    ৳ {item.price * item.quantity}
                  </p>

                  <button
                    onClick={() =>
                      removeItem(item.id)
                    }
                    style={{
                      marginTop: "20px",
                      border: "none",
                      background: "#ffe0e7",
                      color: "#d9345c",
                      padding: "10px 15px",
                      borderRadius: "12px",
                      fontWeight: "900",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "35px",
              background: "white",
              borderRadius: "24px",
              padding: "28px",
              boxShadow:
                "0 6px 18px rgba(0,0,0,0.10)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "18px",
                fontWeight: "800",
              }}
            >
              <span>Items</span>
              <span>{cart.length}</span>
            </div>

            <div
              style={{
                marginTop: "15px",
                display: "flex",
                justifyContent: "space-between",
                fontSize: "18px",
                fontWeight: "800",
              }}
            >
              <span>Delivery</span>
              <span>৳ 80</span>
            </div>

            <hr
              style={{
                margin: "22px 0",
                border: "none",
                borderTop: "1px solid #ddd",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "28px",
                fontWeight: "900",
                color: "#d9468f",
              }}
            >
              <span>Total</span>
              <span>৳ {total + 80}</span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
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
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;