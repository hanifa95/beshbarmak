import { useNavigate } from "react-router-dom";
import { meals } from "../dish/meals";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase-config";

const Menu = ({ cart, setCart }) => {
  const navigate = useNavigate();

  const increase = (dish) => {
    setCart((prev) => ({
      ...prev,
      [dish.id]: prev[dish.id]
        ? { ...prev[dish.id], qty: prev[dish.id].qty + 1 }
        : { ...dish, qty: 1 },
    }));
  };

  const decrease = (dish) => {
    setCart((prev) => {
      const newQty = prev[dish.id]?.qty - 1;

      if (newQty <= 0) {
        const updated = { ...prev };
        delete updated[dish.id];
        return updated;
      }

      return {
        ...prev,
        [dish.id]: { ...prev[dish.id], qty: newQty },
      };
    });
  };

  const totalCount = Object.values(cart).reduce(
    (sum, item) => sum + item.qty,
    0
  );

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem("uid");
    navigate("/");
  };

  return (
    <div className="container-fluid">
      <div className="row pt-3 pb-3 bg-dark-subtle">
        <div className="col-3">
          <h3 className="text-light ps-3">
            Улуттук <span className="text-warning">тамактар</span>
          </h3>
        </div>
        <div className="col-3 d-flex">
          <a href="/" className="text-light ps-5 ms-5 pt-2 fs-5">
            Башкы бет
          </a>
          <a href="" className="text-light ps-5 pt-2 fs-5">
            Меню
          </a>
        </div>
        <div className="col-3"></div>
        <div className="col-3 text-end">
          <button className="btn btn-outline-light me-3" onClick={logout}>Чыгуу</button>
          <button className="btn btn-warning me-2 text-light fs-bold">
            Катталуу  
          </button>
        </div>
      </div>
      <button
        className="btn btn-warning m-3"
        onClick={() => navigate("/cartPage")}
      >
        🛒Себет  ({totalCount})
      </button>

      <div className="row">
        {meals.map((dish) => {
          const qty = cart[dish.id]?.qty || 0;

          return (
            <div className="col-4" key={dish.id}>
              <div className="card p-2 mb-3">
                <img
                  src={dish.img}
                  alt={dish.name}
                  style={{ width: "100%", height: "180px", objectFit: "cover" }}
                  onClick={() => increase(dish)}
                />

                <h5 className="mt-2">{dish.name}</h5>
                <p>{dish.price} сом</p>

                {qty === 0 ? (
                  <button
                    className="btn btn-warning"
                    onClick={() => increase(dish)}
                  >
                   Себетке кошуу
                  </button>
                ) : (
                  <div className="d-flex gap-2 align-items-center">
                    <button
                      className="btn btn-danger"
                      onClick={() => decrease(dish)}
                    >
                      -
                    </button>
                    <span>{qty}</span>
                    <button
                      className="btn btn-success"
                      onClick={() => increase(dish)}
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Menu;