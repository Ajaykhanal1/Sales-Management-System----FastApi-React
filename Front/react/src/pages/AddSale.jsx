import React, { useState, useEffect } from "react";
import axios from "axios";

const AddSale = () => {
  const [products, setProducts] = useState([]); // All products
  const [customerName, setCustomerName] = useState(""); // Customer name
  const [items, setItems] = useState([
    { product_id: "", name: "", price: 0, quantity: 1 }
  ]); // Sale items

  // Fetch products from backend
  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:8000/products", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  // Handle product selection
  const handleProductChange = (index, productId) => {
    const product = products.find(p => p.id === parseInt(productId));
    if (!product) return;

    const newItems = [...items];
    newItems[index] = {
      ...newItems[index],
      product_id: product.id,
      name: product.name,
      price: product.price
    };
    setItems(newItems);
  };

  // Handle quantity change
  const handleQuantityChange = (index, quantity) => {
    if (quantity < 1) quantity = 1;
    const newItems = [...items];
    newItems[index].quantity = quantity;
    setItems(newItems);
  };

  // Add a new item row
  const addItem = () => {
    setItems([...items, { product_id: "", name: "", price: 0, quantity: 1 }]);
  };

  // Remove item row
  const removeItem = (index) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  };

  // Submit sale
  const handleSubmit = () => {
    // Validate
    if (!customerName.trim()) {
      alert("Please enter customer name.");
      return;
    }

    if (items.some(item => !item.product_id || item.quantity < 1)) {
      alert("Please select products and enter valid quantities.");
      return;
    }

    const token = localStorage.getItem("token");

    const requestData = {
      customer_name: customerName,
      items: items.map(item => ({
        product_id: parseInt(item.product_id),
        quantity: parseInt(item.quantity)
      }))
    };

    axios
      .post("http://localhost:8000/sales", requestData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        alert("Sale added successfully");
        setCustomerName("");
        setItems([{ product_id: "", name: "", price: 0, quantity: 1 }]);
      })
      .catch(err => console.log(err.response?.data || err));
  };

  // Calculate total price
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
<div className="add-sale-container">
  <h1 className="Head">Add Sale</h1>

  <input
    type="text"
    placeholder="Customer Name"
    value={customerName}
    onChange={e => setCustomerName(e.target.value)}
  />

  {items.map((item, index) => (
    <div key={index} className="sale-item">
      <select
        value={item.product_id}
        onChange={e => handleProductChange(index, e.target.value)}
      >
        <option value="">-- Select Product --</option>
        {products.map(product => (
          <option key={product.id} value={product.id}>
            {product.name} (${product.price})
          </option>
        ))}
      </select>

      <input
        type="number"
        min="1"
        value={item.quantity}
        onChange={e => handleQuantityChange(index, parseInt(e.target.value))}
        placeholder="Quantity"
      />

      <span>Price: ${item.price * item.quantity}</span>

      {items.length > 1 && (
        <button onClick={() => removeItem(index)}>Remove</button>
      )}
    </div>
  ))}

  <button className="add-item-btn" onClick={addItem}>Add Another Item</button>

  <h3>Total: ${total}</h3>

  <button className="submit-btn" onClick={handleSubmit}>Submit Sale</button>
</div>

  );
};

export default AddSale;
