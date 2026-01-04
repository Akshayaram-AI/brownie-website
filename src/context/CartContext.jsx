import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    // Load cart from localStorage on initialization
    try {
      const savedCart = localStorage.getItem('brownie-cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('brownie-cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cart]);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => 
        i.id === item.id && 
        i.selectedWeight === item.selectedWeight
      );
      
      if (existing) {
        return prev.map(i => 
          i.id === item.id && i.selectedWeight === item.selectedWeight
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      
      return [...prev, item];
    });
  };

  const removeFromCart = (id, selectedWeight) => {
    setCart(prev => prev.filter(item => 
      !(item.id === id && item.selectedWeight === selectedWeight)
    ));
  };

  const updateQuantity = (id, selectedWeight, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id, selectedWeight);
      return;
    }
    setCart(prev => prev.map(item =>
      item.id === id && item.selectedWeight === selectedWeight
        ? { ...item, quantity }
        : item
    ));
  };

  const updateWeight = (id, oldWeight, newWeight, newPrice) => {
    setCart(prev => prev.map(item =>
      item.id === id && item.selectedWeight === oldWeight
        ? { ...item, selectedWeight: newWeight, price: newPrice }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cart,
      isCartOpen,
      setIsCartOpen,
      selectedProduct,
      setSelectedProduct,
      addToCart,
      removeFromCart,
      updateQuantity,
      updateWeight,
      clearCart,
      getTotalPrice,
      getTotalItems
    }}>
      {children}
    </CartContext.Provider>
  );
};
