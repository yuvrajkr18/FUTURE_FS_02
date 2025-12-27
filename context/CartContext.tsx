
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { CartState, CartAction, Product, CartItem } from '../types';

const initialState: CartState = {
  items: [],
  totalAmount: 0,
  totalQuantity: 0,
};

const calculateTotals = (items: CartItem[]) => {
  const totalAmount = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const totalQuantity = items.reduce((acc, item) => acc + item.quantity, 0);
  return { totalAmount, totalQuantity };
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  let updatedItems;

  switch (action.type) {
    case 'INITIALIZE':
      return action.payload;

    case 'ADD_ITEM':
      const existingItemIndex = state.items.findIndex((item) => item.id === action.payload.id);
      const addedQuantity = action.quantity || 1;

      if (existingItemIndex > -1) {
        updatedItems = [...state.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + addedQuantity,
        };
      } else {
        updatedItems = [...state.items, { ...action.payload, quantity: addedQuantity }];
      }
      return { ...state, items: updatedItems, ...calculateTotals(updatedItems) };

    case 'REMOVE_ITEM':
      updatedItems = state.items.filter((item) => item.id !== action.payload);
      return { ...state, items: updatedItems, ...calculateTotals(updatedItems) };

    case 'UPDATE_QUANTITY':
      updatedItems = state.items.map((item) =>
        item.id === action.payload.id ? { ...item, quantity: Math.max(1, action.payload.quantity) } : item
      );
      return { ...state, items: updatedItems, ...calculateTotals(updatedItems) };

    case 'CLEAR_CART':
      return initialState;

    default:
      return state;
  }
};

interface CartContextType extends CartState {
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Persistence logic
  useEffect(() => {
    const savedCart = localStorage.getItem('nova_cart');
    if (savedCart) {
      try {
        const parsed = JSON.parse(savedCart);
        dispatch({ type: 'INITIALIZE', payload: parsed });
      } catch (e) {
        console.error('Failed to parse cart from local storage', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('nova_cart', JSON.stringify(state));
  }, [state]);

  const addItem = (product: Product, quantity?: number) => dispatch({ type: 'ADD_ITEM', payload: product, quantity });
  const removeItem = (id: number) => dispatch({ type: 'REMOVE_ITEM', payload: id });
  const updateQuantity = (id: number, quantity: number) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  return (
    <CartContext.Provider value={{ ...state, addItem, removeItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
