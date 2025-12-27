
import React from 'react';
import { CartItem as CartItemType } from '../types';
import { useCart } from '../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex items-center py-6 border-b border-slate-100 last:border-0 group">
      <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-xl border border-slate-100 flex-shrink-0 flex items-center justify-center p-2 overflow-hidden">
        <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
      </div>

      <div className="ml-4 md:ml-6 flex-1">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="text-sm md:text-base font-semibold text-slate-900 leading-tight">
              {item.title}
            </h4>
            <p className="text-xs text-slate-500 mt-1 capitalize">{item.category}</p>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="text-slate-400 hover:text-red-500 transition-colors"
            title="Remove item"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="px-2.5 py-1 text-slate-500 hover:bg-slate-50 disabled:opacity-30"
              disabled={item.quantity <= 1}
            >
              -
            </button>
            <span className="px-3 py-1 text-sm font-medium border-x border-slate-100 min-w-[2.5rem] text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="px-2.5 py-1 text-slate-500 hover:bg-slate-50"
            >
              +
            </button>
          </div>
          <div className="text-right">
            <span className="block text-sm font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
            <span className="text-[10px] text-slate-400">${item.price.toFixed(2)} each</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
