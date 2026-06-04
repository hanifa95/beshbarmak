import { useNavigate } from "react-router-dom";

const CartPage = ({ cart, setCart }) => {
  const navigate = useNavigate();

  const items = Object.values(cart || {}); // 🔥 защита от undefined

  const increase = (item) => {
    setCart((prev) => ({
      ...prev,
      [item.id]: { ...prev[item.id], qty: prev[item.id].qty + 1 },
    }));
  };

  const decrease = (item) => {
    setCart((prev) => {
      const newQty = prev[item.id].qty - 1;

      if (newQty <= 0) {
        const updated = { ...prev };
        delete updated[item.id];
        return updated;
      }

      return {
        ...prev,
        [item.id]: { ...prev[item.id], qty: newQty },
      };
    });
  };

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="container mt-4">
      <h2>🛒 Себет</h2>

      <button
        className="btn btn-secondary mb-3"
        onClick={() => navigate("/menu")}
      >
        ← Артка
      </button>

      {items.length === 0 ? (
        <p>Себет бош</p>
      ) : (
        <>
          {items.map((item) => (
            <div
              key={item.id}
              className="border p-3 mb-2 d-flex justify-content-between align-items-center"
            >
              <div>
                <h5>{item.name}</h5>
                <p>{item.price} сом</p>
              </div>

              <div className="d-flex gap-2 align-items-center">
                <button
                  className="btn btn-danger"
                  onClick={() => decrease(item)}
                >
                  -
                </button>

                <span>{item.qty}</span>

                <button
                  className="btn btn-success"
                  onClick={() => increase(item)}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          <h4 className="mt-3">Бардыгы: {totalPrice} сом</h4>
        </>
      )}
    </div>
  );
};

export default CartPage;