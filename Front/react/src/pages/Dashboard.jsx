import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [data, setData] = useState({ totalSales: 0, totalCustomers: 0, totalProducts: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    axios.get("http://localhost:8000/dashboard", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      // assuming your backend returns the user info and some stats
      // if not, you can extend your backend to calculate stats
      setData({
        totalSales: res.data.total_sales || 0,
        totalCustomers: res.data.total_customers || 0,
        totalProducts: res.data.total_products || 0,
      });
    })
    .catch(err => console.log(err));
  }, [navigate]);

  return (
<div className="dashboard-container">
  <h1 className="Head">Dashboard</h1>
  <p>Welcome to your Sales Management App!</p>

  <div className="dashboard-stats">
    <div>Total Sales Today: Rs {data.totalSales}</div>
    <div>Total Customers: {data.totalCustomers}</div>
    <div>Total Products: {data.totalProducts}</div>
  </div>
</div>

  );
};

export default Dashboard;
