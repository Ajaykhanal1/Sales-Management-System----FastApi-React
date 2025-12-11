import React from 'react'
import { Link, useNavigate } from 'react-router-dom';


const Navbar = () => {
    const navigate = useNavigate();
    const handleLogout =()=>{
        localStorage.removeItem("token");
        navigate("/");
    };
  return (
    <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/products">Product</Link>
        <Link to="/add-product">Add Product</Link>
        <Link to="/addSale">Add Sales</Link>
        <Link to="/sales">Sales</Link>

        <button onClick={handleLogout}> Logout</button>
    </nav>
  );
};


export default Navbar;
