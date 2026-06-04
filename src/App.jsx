import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import "./App.css";
import ProtectedRoute from "./components/protectedRoute";
import "bootstrap/dist/css/bootstrap.min.css";
import Login from "./pages/login";
import Menu from "./pages/menu";
import CartPage from "./pages/cartPage";
import { useState } from "react";
import Profile from "./pages/profile";

function App() {
  const [cart, setCart] = useState({});
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login cart={cart} setCart={setCart} />} />
        <Route path="/menu" element={<Menu cart={cart} setCart={setCart} />} />
        <Route
          path="/cartPage"
          element={<CartPage cart={cart} setCart={setCart} />}
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile/>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

// import "./App.css";
// import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import ProtectedRoute from "./components/protectedRoute";
// import Login from "./pages/login";
// import Profile from "./pages/profile";
// import Menu from "./pages/menu";

// function App() {
//   return (
//     <div>
//       <Router>
//         <Routes>
//           <Route path="/" element={<Login />} />
//           <Route path="menu" element={<Menu />} />

//          <Route
//             path="/profile"
//             element={
//               <ProtectedRoute>
//                 <Profile/>
//               </ProtectedRoute>
//             }
//           />
//         </Routes>
//       </Router>
//     </div>
//   );
// }

// export default App;
