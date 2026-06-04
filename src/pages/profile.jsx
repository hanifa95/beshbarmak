import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import { signOut } from "firebase/auth";
// import { auth } from "../firebase/firebase-config";
import { getUserByUid } from "../api/user";

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const uid = localStorage.getItem("uid");
    if (!uid) return;

    getUserByUid(uid).then(setUser);
  }, []);

  // const logout = async () => {
  //   await signOut(auth);
  //   localStorage.removeItem("uid");
  //   navigate("/");
  // };

  if (!user) return <p>Загрузка...</p>;

  return (
    <div className="container-fluid bg-light min-vh-100 p-0">
      {/* Header */}
     <div className="bg-warning shadow-lg rounded-bottom-4">
        <div className="container py-3">
          <div className="d-flex justify-content-between align-items-center">
            {/* Локация */}
            <div>
              <small className="text-white d-block">📍 Жеткируу</small>

              <h4 className="fw-bold text-white mb-0">Бишкек, Чуй</h4>
            </div>

            {/* Уведомления */}
            <button
              className="btn btn-light rounded-circle position-relative shadow-sm"
              style={{
                width: "50px",
                height: "50px",
              }}
            >
              <i className="fa-solid fa-bell text-success"></i>

              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                3
              </span>
            </button>
          </div>

          {/* Поиск */}
          <div className="mt-4">
            <div className="input-group shadow-sm">
              <span className="input-group-text bg-white border-0">
                <i className="fa-solid fa-magnifying-glass text-secondary"></i>
              </span>

              <input
                type="text"
                className="form-control border-0 py-2"
                placeholder="Тамактарды издоо..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="row container-fluid ">
        <div className="col-1"></div>
        <div className="col-10 bg-warning p-2 text-white bg-opacity-50  card mt-4 rounded-4 shadow">
          <div className="text-center">
            <button className="btn btn-danger fw-bold mb-3">
              🔥 КҮН АКЦИЯСЫ
            </button>

            <h1 className="fw-bold mb-3 text-dark">Бешбармак жеткирүү!</h1>

            <p className="text-dark">
              Эң даамдуу кыргыз тамактары <br />
              45 мүнөттө эшигиңизге чейин
            </p>

            <button className="btn btn-danger btn-lg fw-bold mt-2 mb-2">
              Меню ачуу
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="container mb-5">
        <h2 className="fw-bold text-center mb-4">Категориялар</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow border-0">
              <img
                src="https://soho-catering.ru/images/shop/products/original/1551249151.8977.jpg"
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
                alt=""
              />
              <div className="card-body">
                <h5 className="fw-bold">Эт тамактары</h5>
                <p className="text-muted">Бешбармак, куурдак, шашлык</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow border-0">
              <img
                src="https://www.russianfood.com/dycontent/images_upl/302/big_301516.jpg"
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
                alt=""
              />
              <div className="card-body">
                <h5 className="fw-bold">Манты & Самсы</h5>
                <p className="text-muted">Жаңы бышырылган</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow border-0">
              <img
                src="https://img.povar.ru/mobile/a5/11/49/9f/shorpo-409463.jpg"
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
                alt=""
              />
              <div className="card-body">
                <h5 className="fw-bold">Шорпо</h5>
                <p className="text-muted">Жылуу шорполор</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Popular */}
      <div className="container pb-5">
        <h2 className="text-center fw-bold mb-4">🔥 Популярдуу тамактар</h2>

        <div className="row g-4 mb-5">
          <div className="col-md-4 ">
            <div className="card h-100 border-0 shadow-lg">
              <span className="badge bg-warning text-dark fs-6 m-3">
                ⭐ Хит
              </span>

              <img
                src="https://multivarka-receptik.ru/wp-content/uploads/2022/10/beshbarmak-reczept-klassicheskij.jpg"
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
                alt=""
              />

              <div className="card-body">
                <h4 className="fw-bold">Бешбармак</h4>

                <p className="text-muted">Кой эти, жука жалбырак, пияз соусу</p>

                <h3 className="text-success fw-bold">450 сом</h3>

                {/* <button className="btn btn-success w-100">Себетке кошуу</button> */}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-lg">
              <span className="badge bg-danger fs-6 m-3">🌶 Ачуу</span>

              <img
                src="https://i.ytimg.com/vi/BzzVLG4NDhM/sddefault.jpg"
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
                alt=""
              />

              <div className="card-body">
                <h4 className="fw-bold">Куурдак</h4>

                <p className="text-muted">Эт, картошка, пияз жана специялар</p>

                <h3 className="text-success fw-bold">380 сом</h3>

                {/* <button className="btn btn-success w-100">Себетке кошуу</button> */}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-lg">
              <span className="badge bg-primary fs-6 m-3">🍲 Жылуу</span>

              <img
                src="https://www.russianfood.com/dycontent/images_upl/362/big_361362.jpg"
                className="card-img-top"
                style={{ height: "250px", objectFit: "cover" }}
                alt=""
              />

              <div className="card-body">
                <h4 className="fw-bold">Шорпо</h4>

                <p className="text-muted">Даамдуу жана пайдалуу шорпо</p>

                <h3 className="text-success fw-bold">300 сом</h3>
{/* 
                <button className="btn btn-success w-100">Себетке кошуу</button> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="navbar bg-warning rounded-3 shadow-lg fixed-bottom pt-3">
        <div className="container justify-content-around text-center">
          <div>
            <i className="fa-solid fa-house text-white fs-4"></i>
            <div className="text-light">Башкы</div>
          </div>

          <div>
           
            <a href="/menu">
            <i className="fa-solid fa-bars fs-4 text-light"></i>
            </a>
            <div className="text-light">Меню</div>
          </div>

          <div>
            <i className="fa-solid fa-cart-shopping fs-4 text-light"></i>
            <div className="text-light">Себет</div>
          </div>

          <div>
            <i className="fa-solid fa-list fs-4 text-light"></i>
            <div className="text-light">Заказ</div>
          </div>

          <div>
            <i className="fa-solid fa-user fs-4 text-light"></i>
            <div className="text-light">Профиль</div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Profile;
