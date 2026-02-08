import React, { useState } from 'react';
import axios from 'axios';

export default function Login({ setLoggedIn }) {
  const [user, setUser] = useState({ username: '', password: '' });

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:5000/users/login', user);
      localStorage.setItem('token', res.data.token);
      setLoggedIn(true);
    } catch (err) {
      if (err.response && err.response.status === 403) {
        window.alert('You are already logged in on another device.');
      } else {
        window.alert('Invalid username/password');
      }
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-6">Store Login</h2>
        <input className="w-full border p-2 mb-4 rounded" placeholder="Username" onChange={e => setUser({...user, username: e.target.value})}/>
        <input className="w-full border p-2 mb-6 rounded" type="password" placeholder="Password" onChange={e => setUser({...user, password: e.target.value})}/>
        <button onClick={handleLogin} className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
      </div>
    </div>
  );
}