import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import ProtectedRoute from "./ProtectedRoute";
import Product from "./pages/Product";
import Navbar from "./pages/Navbar";
import AddProduct from "./pages/AddProduct";
import Sales from "./pages/Sales";
import AddSale from "./pages/AddSale";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />          {/* Login page */}
        <Route path="/register" element={<Register />} /> {/* Register page */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/products" element={<ProtectedRoute><Product /></ProtectedRoute>} /> {/* Fixed closing */}
        <Route path="/addSale" element={<ProtectedRoute><AddSale /></ProtectedRoute>} /> {/* Fixed closing */}
        <Route path="/sales" element={<ProtectedRoute><Sales /></ProtectedRoute>} /> {/* Fixed closing */}
        <Route path="/add-product" element={ <ProtectedRoute><AddProduct /></ProtectedRoute>}/>
      </Routes>
    </Router>
  );
};

export default App;
