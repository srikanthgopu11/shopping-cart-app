import React from 'react';
import { PlusCircle } from 'lucide-react';

const ItemList = ({ items, onAddToCart }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {items.map((item) => (
        <div key={item._id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
          <div className="h-48 overflow-hidden bg-gray-50">
             <img 
               src={item.image} 
               alt={item.name} 
               className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
             />
          </div>
          <div className="p-5">
            <h3 className="text-lg font-bold text-gray-800 truncate">{item.name}</h3>
            <p className="text-blue-600 font-bold text-xl mt-1">${item.price}</p>
            <button 
              onClick={() => onAddToCart(item._id)}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2.5 rounded-xl hover:bg-blue-700 transition font-semibold shadow-md active:scale-95"
            >
              <PlusCircle size={18} /> Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;