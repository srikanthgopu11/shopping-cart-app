import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Login from './components/Login';
import Navbar from './components/Navbar';
import ItemList from './components/ItemList';

const API_URL = "http://localhost:5000";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isLoggedIn) {
      fetchItems();
    }
  }, [isLoggedIn]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/items`);
      setItems(res.data);
    } catch (err) {
      console.error("Error fetching items:", err);
    } finally {
      setLoading(false);
    }
  };

  const getHeaders = () => ({
    headers: { Authorization: localStorage.getItem('token') }
  });

  const handleAddToCart = async (itemId) => {
    try {
      await axios.post(`${API_URL}/carts`, { itemId }, getHeaders());
      window.alert("✅ Item added to cart!");
    } catch (err) {
      window.alert("❌ Failed to add to cart. Please try logging in again.");
    }
  };

  const handleShowCart = async () => {
    try {
      const res = await axios.get(`${API_URL}/carts`, getHeaders());
      if (res.data.length === 0) return window.alert("Your cart is empty");
      const cartDetails = res.data.map(c => `• ${c.itemId.name} ($${c.itemId.price})`).join('\n');
      window.alert(`🛒 Your Cart:\n${cartDetails}`);
    } catch (err) {
      window.alert("Session expired. Please login again.");
    }
  };

  const handleShowHistory = async () => {
    try {
      const res = await axios.get(`${API_URL}/orders`, getHeaders());
      if (res.data.length === 0) return window.alert("No order history found");
      const historyDetails = res.data.map(o => `Order ID: ${o._id}\nDate: ${new Date(o.orderDate).toLocaleDateString()}`).join('\n\n');
      window.alert(`📜 Order History:\n${historyDetails}`);
    } catch (err) {
      window.alert("Error fetching history");
    }
  };

  const handleCheckout = async () => {
    try {
      await axios.post(`${API_URL}/orders`, {}, getHeaders());
      window.alert("🎉 Order successful!");
    } catch (err) {
      window.alert(err.response?.data?.error || "Checkout failed");
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(`${API_URL}/users/logout`, {}, getHeaders());
    } finally {
      localStorage.removeItem('token');
      setIsLoggedIn(false);
    }
  };

  if (!isLoggedIn) {
    return <Login setLoggedIn={setIsLoggedIn} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar 
        onShowCart={handleShowCart}
        onShowHistory={handleShowHistory}
        onCheckout={handleCheckout}
        onLogout={handleLogout}
      />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Available Products</h2>
        
        {loading ? (
          <p className="text-center text-gray-500">Loading items...</p>
        ) : items.length > 0 ? (
          <ItemList items={items} onAddToCart={handleAddToCart} />
        ) : (
          <div className="bg-white p-10 rounded-xl shadow text-center">
            <p className="text-xl text-gray-600">No items found in database.</p>
            <p className="text-sm text-gray-400 mt-2">Make sure you ran the PowerShell seed commands!</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;