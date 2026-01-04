import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useCart } from '../context/CartContext';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import Checkout from './Checkout';
import { MENU_CATEGORIES } from '../data/menuData';

const Cart = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    getTotalPrice,
    clearCart,
    updateWeight
  } = useCart();

  const cartRef = useRef(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [editingQuantity, setEditingQuantity] = useState(null);

  useEffect(() => {
    if (isCartOpen) {
      gsap.fromTo(cartRef.current,
        { x: '0%', opacity: 0 },
        { x: '0%', opacity: 1, duration: 0.4, ease: 'power3.out' }
      );
      // Lock background scroll
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      // Restore background scroll
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
    
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isCartOpen]);

  const handleClose = () => {
    gsap.to(cartRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'power3.in',
      onComplete: () => setIsCartOpen(false)
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsCheckoutOpen(true);
  };

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50"
        style={{ 
          backgroundColor: 'rgba(45, 36, 32, 0.6)'
        }}
        onClick={handleClose}
      />

      {/* Cart Sidebar */}
      <div
        ref={cartRef}
        className="fixed top-0 right-0 h-full w-full sm:w-[90%] md:w-[480px] z-50 bg-white shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b" style={{ borderColor: 'rgba(45, 36, 32, 0.1)' }}>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-3xl font-bold" style={{ color: '#2D2420' }}>
              Your Cart
            </h2>
            <button
              onClick={handleClose}
              className="interactive p-2 hover:scale-110 transition-transform"
              style={{ color: '#2D2420' }}
            >
              <X size={28} />
            </button>
          </div>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="interactive mt-4 text-sm flex items-center gap-2 hover:scale-105 transition-transform"
              style={{ color: '#C66C49' }}
            >
              <Trash2 size={16} />
              Clear All
            </button>
          )}
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <svg
                width="120"
                height="120"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2D2420"
                strokeWidth="1"
                opacity="0.2"
                className="mb-4"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <p className="text-lg" style={{ color: '#2D2420', opacity: 0.5 }}>
                Your cart is empty
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item, index) => {
                // Find the original product data to get available weights
                const originalProduct = Object.values(MENU_CATEGORIES)
                  .flatMap(cat => cat.items)
                  .find(p => p.id === item.id);
                
                return (
                  <div
                    key={`${item.id}-${item.selectedWeight}`}
                    className="flex gap-4 p-4 bg-cream rounded-lg"
                  >
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1" style={{ color: '#2D2420' }}>
                        {item.name}
                      </h3>
                      
                      {/* Weight Selector */}
                      {originalProduct && originalProduct.weights && originalProduct.weights.length > 1 ? (
                        <select
                          value={item.selectedWeight}
                          onChange={(e) => {
                            const newWeightObj = originalProduct.weights.find(w => w.label === e.target.value);
                            if (newWeightObj) {
                              updateWeight(item.id, item.selectedWeight, newWeightObj.label, newWeightObj.price);
                            }
                          }}
                          className="text-sm mb-2 px-2 py-1 border rounded"
                          style={{ color: '#2D2420', borderColor: '#C66C49' }}
                        >
                          {originalProduct.weights.map(w => (
                            <option key={w.label} value={w.label}>
                              {w.label} - ₹{w.price}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <p className="text-sm mb-2" style={{ color: '#2D2420', opacity: 0.6 }}>
                          {item.selectedWeight}
                        </p>
                      )}
                      
                      {item.customMessage && (
                        <p className="text-xs mb-2 px-2 py-1 bg-white rounded" style={{ color: '#C66C49', fontStyle: 'italic' }}>
                          📝 {item.customMessage}
                        </p>
                      )}
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedWeight, item.quantity - 1)}
                          className="interactive w-8 h-8 flex items-center justify-center bg-white hover:scale-110 transition-transform rounded"
                          style={{ color: '#2D2420' }}
                        >
                          <Minus size={14} />
                        </button>
                        {editingQuantity === `${item.id}-${item.selectedWeight}` ? (
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => {
                              const val = parseInt(e.target.value) || 1;
                              updateQuantity(item.id, item.selectedWeight, Math.max(1, val));
                            }}
                            onBlur={() => setEditingQuantity(null)}
                            autoFocus
                            className="w-16 text-center font-semibold px-2 py-1 border rounded"
                            style={{ color: '#2D2420', borderColor: '#C66C49' }}
                          />
                        ) : (
                          <span
                            onClick={() => setEditingQuantity(`${item.id}-${item.selectedWeight}`)}
                            className="font-semibold w-16 text-center cursor-pointer hover:bg-white rounded px-2 py-1"
                            style={{ color: '#2D2420' }}
                          >
                            {item.quantity}
                          </span>
                        )}
                        <button
                          onClick={() => updateQuantity(item.id, item.selectedWeight, item.quantity + 1)}
                          className="interactive w-8 h-8 flex items-center justify-center bg-white hover:scale-110 transition-transform rounded"
                          style={{ color: '#2D2420' }}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedWeight)}
                        className="interactive hover:scale-110 transition-transform"
                        style={{ color: '#C66C49' }}
                      >
                        <Trash2 size={18} />
                      </button>
                      <span className="font-bold text-sm" style={{ color: '#C66C49' }}>
                        {item.price === 'Custom' ? 'Custom Quote' : `₹${item.price * item.quantity}`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t" style={{ borderColor: 'rgba(45, 36, 32, 0.1)' }}>
            <div className="flex items-center justify-between mb-6">
              <span className="font-display text-2xl font-bold" style={{ color: '#2D2420' }}>
                Total
              </span>
              <span className="font-display text-3xl font-bold" style={{ color: '#C66C49' }}>
                {cart.some(item => item.price === 'Custom') ? 'Custom Quote' : `₹${getTotalPrice()}`}
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="interactive w-full py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: '#C66C49',
                color: '#F9F7F2'
              }}
            >
              PROCEED TO CHECKOUT
            </button>
            <p className="mt-4 text-xs text-center" style={{ color: '#2D2420', opacity: 0.5 }}>
              Continue to enter your details and payment
            </p>
          </div>
        )}
      </div>
      
      {/* Checkout Modal */}
      <Checkout isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </>
  );
};

export default Cart;
