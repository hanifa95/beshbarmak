import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase/firebase-config";
import { useNavigate } from "react-router-dom";
import { getUserByUid, createUser } from "../api/user";

const TestLogin = () => {
  const navigate = useNavigate();

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      localStorage.setItem("uid", user.uid);

      const existingUser = await getUserByUid(user.uid);

      if (!existingUser) {
        await createUser({
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          avatar: user.photoURL,
          phone: user.phoneNumber || "",
          createdAt: new Date().toISOString(),
        });
      }

      navigate("/Profile");
    } catch (error) {
      console.error("Ошибка входа:", error);
    }
  };
  
  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
    <div
      className="card shadow-lg p-4 border-0 rounded-4"
      style={{ width: "400px" }}
    >
      <h1 className="text-center mb-4 fw-bold text-warning">
        Катталуу
      </h1>
  
      {/* Аты */}
      <div className="mb-3">
        <label className="form-label fw-semibold">
          Атыңыз
        </label>
        <input
          type="text"
          className="form-control form-control-lg rounded-3"
          placeholder="Атыңыз"
        />
      </div>
  
      {/* Email */}
      <div className="mb-3">
        <label className="form-label fw-semibold">
          Email
        </label>
        <input
          type="email"
          className="form-control form-control-lg rounded-3"
          placeholder="example@gmail.com"
        />
      </div>
  
      {/* Телефон */}
      <div className="mb-4">
        <label className="form-label fw-semibold">
          Телефон
        </label>
        <input
          type="tel"
          className="form-control form-control-lg rounded-3"
          placeholder="+996 700 00 00 00"
        />
      </div>
  
      {/* Катталуу */}
      <button className="btn btn-warning btn-lg w-100 rounded-3 mb-3">
        Катталуу
      </button>
  
      {/* Divider */}
      <div className="text-center text-muted mb-3">
        — же —
      </div>
  
      {/* Google */}
      <button  className="btn btn-outline-dark"   onClick={loginWithGoogle} >
        <i class="fa-solid fa-magnifying-glass text-warning"></i>Google аркылуу кируу
        </button>
    </div>
  </div>
  )

};

export default TestLogin;


















