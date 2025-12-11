import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Product = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    axios.get("http://localhost:8000/products", {
      headers: { Authorization: `Bearer ${token}` }, // <- fix here
    })
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, [navigate]);

  return (
    <div style={{textAlign:'center'}}>
      <h1 className="Head">Products</h1>
      {products.length === 0 && <p>No Products Found.</p>}
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.id}_
            {p.name} - Rs {p.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Product;
