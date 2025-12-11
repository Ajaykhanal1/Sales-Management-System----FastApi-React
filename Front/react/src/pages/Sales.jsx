import React, { useEffect, useState } from "react";
import axios from "axios";

const Sales = () => {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return; // user not logged in

    axios.get("http://localhost:8000/sales", {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then(res => setSales(res.data))
    .catch(err => console.log(err));
  }, []);

  return (
<div className="sales-container">
  <h1 className="Head">Sales</h1>
  {sales.length === 0 && <p>No sales found.</p>}
  <ul>
    {sales.map(s => (
      <li key={s.id}>
        <span>{s.product_name}</span>
        <span>{s.customer_name}</span>
        <span>Rs {s.total_price}</span>
      </li>
    ))}
  </ul>
</div>

  );
};

export default Sales;
