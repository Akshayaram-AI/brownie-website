import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { X, User, Phone, MapPin, Mail } from 'lucide-react';
import { auth } from '../firebase/config';

const Checkout = ({ isOpen, onClose }) => {
  const { cart, getTotalPrice } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    email: ''
  });
  const [showPayment, setShowPayment] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Check if user is logged in
      if (auth) {
        const currentUser = auth.currentUser;
        if (currentUser) {
          // Get user details from localStorage
          const userDetails = JSON.parse(localStorage.getItem('userDetails') || '{}');
          setFormData({
            name: userDetails.name || '',
            phone: userDetails.phoneNumber || '',
            location: userDetails.location || '',
            email: userDetails.email || currentUser.email || ''
          });
        }
      }
      // Prevent body scroll when modal is open
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      // Restore body scroll when modal is closed
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
    
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Show GPay QR code instead of immediately going to WhatsApp
    setShowPayment(true);
    
    // After 3-4 seconds, show WhatsApp button
    setTimeout(() => {
      setShowWhatsApp(true);
    }, 3500);
  };

  const handleWhatsAppRedirect = () => {
    // Generate WhatsApp message
    const orderDetails = cart.map((item, index) => {
      let itemText = `${index + 1}. ${item.name} (${item.selectedWeight}) x ${item.quantity}`;
      if (item.price !== 'Custom') {
        itemText += ` = ₹${item.price * item.quantity}`;
      }
      if (item.customMessage) {
        itemText += `\n   📝 ${item.customMessage}`;
      }
      return itemText;
    }).join('\n\n');

    const hasCustomItems = cart.some(item => item.price === 'Custom');
    const totalPrice = hasCustomItems ? 'Custom Quote' : `₹${getTotalPrice()}`;
    
    let message = `Hello! I would like to order:\n\n${orderDetails}\n\nTotal: ${totalPrice}\n\n`;
    
    message += `Customer Details:\n`;
    message += `Name: ${formData.name}\n`;
    message += `Phone: ${formData.phone}\n`;
    message += `Location: ${formData.location}\n`;
    message += `Email: ${formData.email}\n\n`;
    message += `Payment: GPay completed\n\n`;
    message += `Please confirm my order. Thank you!`;
    
    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = '919894020289';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
    onClose();
  };

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4" 
      style={{ 
        backgroundColor: 'rgba(45, 36, 32, 0.8)'
      }} 
      onClick={handleOverlayClick}
      onWheel={(e) => e.preventDefault()}
    >
      <div 
        className="bg-white w-full max-w-2xl rounded-xl sm:rounded-2xl shadow-2xl flex flex-col" 
        style={{ maxHeight: '85vh', height: 'auto' }} 
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex-shrink-0 bg-white border-b px-4 sm:px-6 py-4 flex items-center justify-between rounded-t-2xl" style={{ borderColor: 'rgba(45, 36, 32, 0.1)' }}>
          <h2 className="font-display text-2xl sm:text-3xl font-bold" style={{ color: '#2D2420' }}>
            Checkout
          </h2>
          <button
            onClick={onClose}
            className="interactive p-2 hover:scale-110 transition-transform rounded-full"
            style={{ color: '#2D2420' }}
          >
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-scroll flex-1 scrollbar-thin" style={{ overflowY: 'scroll', WebkitOverflowScrolling: 'touch' }}>
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          {/* Name */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>
              <User size={18} />
              Full Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors"
              style={{ borderColor: '#2D2420', color: '#2D2420' }}
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>
              <Phone size={18} />
              Phone Number *
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="+91 XXXXX XXXXX"
              className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors"
              style={{ borderColor: '#2D2420', color: '#2D2420' }}
              required
            />
          </div>

          {/* Location */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>
              <MapPin size={18} />
              Location *
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              placeholder="City, State"
              className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors"
              style={{ borderColor: '#2D2420', color: '#2D2420' }}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>
              <Mail size={18} />
              Email *
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="your@email.com"
              className="w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-colors"
              style={{ borderColor: '#2D2420', color: '#2D2420' }}
              required
            />
          </div>

          {/* Order Summary */}
          <div className="pt-6 border-t" style={{ borderColor: 'rgba(45, 36, 32, 0.1)' }}>
            <h3 className="font-display text-xl font-bold mb-4" style={{ color: '#2D2420' }}>
              Order Summary
            </h3>
            <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between text-sm" style={{ color: '#2D2420' }}>
                  <span>{item.name} ({item.selectedWeight}) x {item.quantity}</span>
                  <span className="font-semibold" style={{ color: '#C66C49' }}>
                    {item.price === 'Custom' ? 'Custom' : `₹${item.price * item.quantity}`}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center pt-4 border-t" style={{ borderColor: 'rgba(45, 36, 32, 0.1)' }}>
              <span className="font-display text-2xl font-bold" style={{ color: '#2D2420' }}>
                Total
              </span>
              <span className="font-display text-3xl font-bold" style={{ color: '#C66C49' }}>
                {cart.some(item => item.price === 'Custom') ? 'Custom Quote' : `₹${getTotalPrice()}`}
              </span>
            </div>
          </div>

          {/* GPay QR Code Section (shown after form submit) */}
          {showPayment && (
            <div className="pt-6 border-t animate-fade-in" style={{ borderColor: 'rgba(45, 36, 32, 0.1)' }}>
              <h3 className="font-display text-xl font-bold mb-4 text-center" style={{ color: '#2D2420' }}>
                Complete Payment via GPay
              </h3>
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-xl text-center">
                <div className="bg-white p-4 rounded-lg inline-block mb-4">
                  {/* QR Code Placeholder - Replace with actual QR code */}
                  <div className="w-48 h-48 bg-white flex items-center justify-center border-4 border-dashed" style={{ borderColor: '#C66C49' }}>
                    <div className="text-center">
                      <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                        {/* Simple QR-like pattern */}
                        <rect x="10" y="10" width="30" height="30" fill="#2D2420"/>
                        <rect x="50" y="10" width="10" height="10" fill="#2D2420"/>
                        <rect x="70" y="10" width="10" height="10" fill="#2D2420"/>
                        <rect x="90" y="10" width="10" height="10" fill="#2D2420"/>
                        <rect x="110" y="10" width="10" height="10" fill="#2D2420"/>
                        <rect x="130" y="10" width="10" height="10" fill="#2D2420"/>
                        <rect x="160" y="10" width="30" height="30" fill="#2D2420"/>
                        <rect x="10" y="50" width="10" height="10" fill="#2D2420"/>
                        <rect x="30" y="50" width="10" height="10" fill="#2D2420"/>
                        <rect x="50" y="50" width="30" height="30" fill="#2D2420"/>
                        <rect x="90" y="50" width="10" height="10" fill="#2D2420"/>
                        <rect x="110" y="50" width="30" height="30" fill="#2D2420"/>
                        <rect x="160" y="50" width="10" height="10" fill="#2D2420"/>
                        <rect x="180" y="50" width="10" height="10" fill="#2D2420"/>
                        <rect x="10" y="90" width="10" height="10" fill="#2D2420"/>
                        <rect x="30" y="90" width="10" height="10" fill="#2D2420"/>
                        <rect x="50" y="90" width="10" height="10" fill="#2D2420"/>
                        <rect x="70" y="90" width="60" height="20" fill="#2D2420"/>
                        <rect x="160" y="90" width="10" height="10" fill="#2D2420"/>
                        <rect x="180" y="90" width="10" height="10" fill="#2D2420"/>
                        <rect x="10" y="160" width="30" height="30" fill="#2D2420"/>
                        <rect x="50" y="160" width="10" height="10" fill="#2D2420"/>
                        <rect x="90" y="160" width="20" height="30" fill="#2D2420"/>
                        <rect x="130" y="160" width="10" height="10" fill="#2D2420"/>
                        <rect x="160" y="160" width="30" height="30" fill="#2D2420"/>
                        <text x="100" y="105" fontSize="10" fill="#C66C49" textAnchor="middle" fontWeight="bold">SCAN TO PAY</text>
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>
                  📱 Scan this QR code with Google Pay
                </p>
                <p className="text-sm mb-4" style={{ color: '#2D2420', opacity: 0.7 }}>
                  UPI ID: yourUPI@okaxis
                </p>
                <div className="bg-white/50 rounded-lg p-3">
                  <p className="text-lg font-bold" style={{ color: '#C66C49' }}>
                    Amount: {cart.some(item => item.price === 'Custom') ? 'As Quoted' : `₹${getTotalPrice()}`}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button (before payment) or WhatsApp Button (after payment) */}
          {!showPayment ? (
            <button
              type="submit"
              className="w-full py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105"
              style={{ backgroundColor: '#C66C49', color: '#F9F7F2' }}
            >
              PROCEED TO PAYMENT
            </button>
          ) : (
            <>
              {showWhatsApp && (
                <button
                  type="button"
                  onClick={handleWhatsAppRedirect}
                  className="w-full py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 animate-fade-in flex items-center justify-center gap-3"
                  style={{ backgroundColor: '#25D366', color: '#FFFFFF' }}
                >
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  CONTACT VIA WHATSAPP
                </button>
              )}
            </>
          )}

          <p className="text-xs text-center" style={{ color: '#2D2420', opacity: 0.5 }}>
            {!showPayment 
              ? 'Complete your details to proceed to payment'
              : showWhatsApp 
                ? 'Click to send order confirmation via WhatsApp'
                : 'Please complete the payment. WhatsApp button will appear shortly...'
            }
          </p>
        </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
