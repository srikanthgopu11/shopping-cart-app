import React from 'react';
import { ShoppingBag, History, LogOut, ShoppingCart } from 'lucide-react';

const Navbar = ({ onShowCart, onShowHistory, onCheckout, onLogout }) => {
  return (
    <nav className="bg-white shadow-sm border-b p-4 mb-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <ShoppingBag className="text-white" size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-800">ABCDE E-Store</span>
        </div>
        
        {/* Buttons Section */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onCheckout}
            className="bg-green-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-green-700 transition shadow-sm"
          >
            Checkout
          </button>

          <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>

          <button onClick={onShowCart} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition" title="View Cart">
            <ShoppingCart size={24} />
          </button>

          <button onClick={onShowHistory} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition" title="Order History">
            <History size={24} />
          </button>

          <button onClick={onLogout} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition" title="Logout">
            <LogOut size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;