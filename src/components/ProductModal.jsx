import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { useCart } from '../context/CartContext';
import { MENU_CATEGORIES } from '../data/menuData';
import { X } from 'lucide-react';

gsap.registerPlugin(Flip);

const ProductModal = () => {
  const { selectedProduct, setSelectedProduct, addToCart } = useCart();
  const modalRef = useRef(null);
  const [selectedWeight, setSelectedWeight] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [customMessage, setCustomMessage] = useState('');
  const [selectedBrownieType, setSelectedBrownieType] = useState(null);
  const [fusionEggType, setFusionEggType] = useState('egg');
  const [comboSize, setComboSize] = useState(2);
  const [comboSelections, setComboSelections] = useState([]);
  const [slabDetails, setSlabDetails] = useState({
    occasion: '',
    size: '',
    flavors: '',
    customization: ''
  });

  // Get all brownie types for single piece selection
  const brownieTypes = Object.values(MENU_CATEGORIES)
    .filter(cat => cat.name !== 'Special Occasions')
    .flatMap(cat => cat.items.map(item => ({
      name: item.name,
      price: item.price || item.weights?.[0]?.price || 50
    })));

  useEffect(() => {
    if (selectedProduct) {
      setSelectedWeight(selectedProduct.weights?.[0] || null);
      setQuantity(1);
      setCustomMessage('');
      setSelectedBrownieType(brownieTypes[0]);
      setFusionEggType('egg');
      setComboSize(2);
      setComboSelections(selectedProduct.type === 'combo' ? [null, null] : []);
      setSlabDetails({
        occasion: '',
        size: '',
        flavors: '',
        customization: ''
      });
      
      // Animate modal entrance
      gsap.fromTo(modalRef.current,
        {
          opacity: 0,
          scale: 0.9
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'power3.out'
        }
      );
    }
  }, [selectedProduct]);

  const handleClose = () => {
    gsap.to(modalRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.3,
      ease: 'power3.in',
      onComplete: () => setSelectedProduct(null)
    });
  };

  const handleAddToCart = () => {
    if (selectedProduct.type === 'slab') {
      // For slabs, create custom message from form
      const slabMessage = `
Occasion: ${slabDetails.occasion}
Size/Quantity: ${slabDetails.size}
Flavors: ${slabDetails.flavors}
Special Requests: ${slabDetails.customization}
      `.trim();
      
      addToCart({
        ...selectedProduct,
        selectedWeight: 'Custom Order',
        price: 'Custom',
        quantity: 1,
        customMessage: slabMessage
      });
    } else if (selectedProduct.type === 'single') {
      // For single pieces, use selected brownie type
      addToCart({
        ...selectedProduct,
        name: `${selectedProduct.name} - ${selectedBrownieType.name}`,
        selectedWeight: 'Custom Order',
        price: 'Custom',
        quantity,
        customMessage: `Brownie Type: ${selectedBrownieType.name}\nQuantity: ${quantity} pieces`
      });
    } else if (selectedProduct.type === 'combo') {
      // For combos, create custom message from selections
      const comboMessage = `
Combo Type: ${comboSize}-in-1 Combo
Flavors:
${comboSelections.map((flavor, i) => `${i + 1}. ${flavor?.name || 'Not selected'} (${flavor?.weight || '250gm'})`).join('\n')}
Quantity: ${quantity} combo(s)
      `.trim();
      
      addToCart({
        ...selectedProduct,
        selectedWeight: 'Custom Order',
        price: 'Custom',
        quantity,
        customMessage: comboMessage
      });
    } else {
      // Regular products
      if (!selectedWeight) return;
      
      // Check if it's a fusion brownie (except Muttai Mittai) to add egg/eggless info
      const isFusionWithEggOption = selectedProduct.id?.startsWith('fusion-') && 
                                     selectedProduct.name !== 'Muttai Mittai Magic' && 
                                     selectedProduct.originalName !== 'Muttai Mittai';
      const productName = isFusionWithEggOption 
        ? `${selectedProduct.name} (${fusionEggType === 'egg' ? 'With Egg' : 'Eggless'})`
        : selectedProduct.name;
      
      addToCart({
        ...selectedProduct,
        name: productName,
        selectedWeight: selectedWeight.label,
        price: selectedWeight.price,
        quantity,
        customMessage: customMessage.trim() || null
      });
    }

    // Success animation
    gsap.to(modalRef.current, {
      scale: 1.05,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: handleClose
    });
  };

  if (!selectedProduct) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(45, 36, 32, 0.8)' }}
      onClick={handleClose}
    >
      <div
        ref={modalRef}
        className="relative w-[92vw] h-[92vh] sm:h-auto sm:w-[95vw] md:w-full max-w-4xl bg-white overflow-hidden shadow-2xl rounded-lg sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
        style={{ maxHeight: '92vh', display: 'flex', flexDirection: 'column' }}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="interactive absolute top-2 right-2 z-10 p-1.5 bg-white rounded-full shadow-lg hover:scale-110 transition-transform"
          style={{ color: '#2D2420' }}
        >
          <X size={20} />
        </button>

        <div className="flex flex-col md:grid md:grid-cols-2 gap-0 overflow-hidden h-full">
          {/* Top/Left - Image */}
          <div className={`relative product-modal flex-shrink-0 overflow-hidden ${selectedProduct.type === 'combo' || selectedProduct.type === 'slab' ? 'h-44 md:h-auto bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center p-4' : 'h-52 md:h-auto bg-white'}`}>
            <img
              src={
                selectedProduct.type === 'combo' 
                  ? (comboSize === 2 ? '/brownie images webp/2in1.webp' : '/brownie images webp/3in1.webp')
                  : selectedProduct.img
              }
              alt={selectedProduct.name}
              className={`modal-image ${selectedProduct.type === 'combo' || selectedProduct.type === 'slab' ? 'max-h-full max-w-full object-contain drop-shadow-2xl rounded-lg' : 'w-full h-full object-cover md:object-contain'}`}
              style={{
                maxHeight: '100%',
                maxWidth: '100%',
                objectFit: 'cover',
                objectPosition: 'center'
              }}
            />
          </div>

          {/* Bottom/Right - Details */}
          <div className={`${selectedProduct.type === 'combo' || selectedProduct.type === 'slab' ? 'p-3 sm:p-6 md:p-6' : 'p-3 sm:p-6 md:p-8 lg:p-12'} flex flex-col overflow-y-auto flex-1 bg-white`} style={{ minHeight: 0 }}>
            <div>
              <h2 className={`font-display ${selectedProduct.type === 'combo' || selectedProduct.type === 'slab' ? 'text-lg sm:text-2xl md:text-3xl' : 'text-xl sm:text-3xl md:text-4xl'} font-bold ${selectedProduct.type === 'combo' || selectedProduct.type === 'slab' ? 'mb-2 sm:mb-3' : 'mb-2 sm:mb-4'}`} style={{ color: '#2D2420' }}>
                {selectedProduct.name}
              </h2>
              <p className={`${selectedProduct.type === 'combo' || selectedProduct.type === 'slab' ? 'text-xs sm:text-sm md:text-base mb-2 sm:mb-4' : 'text-xs sm:text-base md:text-lg mb-3 sm:mb-6'}`} style={{ color: '#2D2420', opacity: 0.7 }}>
                {selectedProduct.desc}
              </p>

              {selectedProduct.note && (
                <div className="mb-6 p-4 bg-amber/10 border-l-4" style={{ borderColor: '#C66C49' }}>
                  <p className="text-sm font-semibold" style={{ color: '#C66C49' }}>
                    {selectedProduct.note}
                  </p>
                </div>
              )}

              {/* SLAB - Custom Order Form */}
              {selectedProduct.type === 'slab' && (
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                      OCCASION TYPE *
                    </label>
                    <select
                      value={slabDetails.occasion}
                      onChange={(e) => setSlabDetails(prev => ({ ...prev, occasion: e.target.value }))}
                      className="w-full px-4 py-3 border-2"
                      style={{ borderColor: '#2D2420', color: '#2D2420' }}
                      required
                    >
                      <option value="">Select Occasion</option>
                      <option value="Birthday">Birthday</option>
                      <option value="Anniversary">Anniversary</option>
                      <option value="Wedding">Wedding</option>
                      <option value="Corporate Event">Corporate Event</option>
                      <option value="Baby Shower">Baby Shower</option>
                      <option value="Other">Other Celebration</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                      SIZE / QUANTITY *
                    </label>
                    <input
                      type="text"
                      value={slabDetails.size}
                      onChange={(e) => setSlabDetails(prev => ({ ...prev, size: e.target.value }))}
                      placeholder="e.g., 1kg, 20 pieces, serves 15-20"
                      className="w-full px-4 py-3 border-2"
                      style={{ borderColor: '#2D2420', color: '#2D2420' }}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                      BROWNIE FLAVORS *
                    </label>
                    <textarea
                      value={slabDetails.flavors}
                      onChange={(e) => setSlabDetails(prev => ({ ...prev, flavors: e.target.value }))}
                      placeholder="e.g., Half chocolate, half vanilla OR 3 flavors - chocolate, nuts, choco chip"
                      className="w-full px-4 py-3 border-2 resize-none"
                      style={{ borderColor: '#2D2420', color: '#2D2420' }}
                      rows="2"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                      CUSTOMIZATION & MESSAGE
                    </label>
                    <textarea
                      value={slabDetails.customization}
                      onChange={(e) => setSlabDetails(prev => ({ ...prev, customization: e.target.value }))}
                      placeholder="Any special decorations, messages to write, dietary requirements, etc."
                      className="w-full px-4 py-3 border-2 resize-none"
                      style={{ borderColor: '#2D2420', color: '#2D2420' }}
                      rows="3"
                    />
                  </div>
                </div>
              )}

              {/* SINGLE PIECE - Brownie Type Selector */}
              {selectedProduct.type === 'single' && (
                <>
                  <div className="mb-6">
                    <h3 className="font-semibold text-sm mb-4 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                      SELECT BROWNIE TYPE
                    </h3>
                    <select
                      value={selectedBrownieType?.name || ''}
                      onChange={(e) => {
                        const selected = brownieTypes.find(b => b.name === e.target.value);
                        setSelectedBrownieType(selected);
                      }}
                      className="w-full px-4 py-3 border-2 text-sm"
                      style={{ borderColor: '#2D2420', color: '#2D2420' }}
                    >
                      {brownieTypes.map((brownie, index) => (
                        <option key={index} value={brownie.name}>
                          {brownie.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Quantity for Single Piece */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-sm mb-4 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                      QUANTITY
                    </h3>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="interactive w-12 h-12 flex items-center justify-center font-bold text-xl transition-all hover:scale-110"
                        style={{
                          backgroundColor: '#F9F7F2',
                          color: '#2D2420',
                          border: '2px solid #2D2420'
                        }}
                      >
                        −
                      </button>
                      <span className="text-2xl font-bold w-12 text-center" style={{ color: '#2D2420' }}>
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="interactive w-12 h-12 flex items-center justify-center font-bold text-xl transition-all hover:scale-110"
                        style={{
                          backgroundColor: '#F9F7F2',
                          color: '#2D2420',
                          border: '2px solid #2D2420'
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* COMBO - Flavor Selection */}
              {selectedProduct.type === 'combo' && (
                <>
                  {/* Combo Size Selector */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-sm mb-4 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                      HOW MANY FLAVORS?
                    </h3>
                    <select
                      value={comboSize}
                      onChange={(e) => {
                        const newSize = parseInt(e.target.value);
                        setComboSize(newSize);
                        setComboSelections(Array(newSize).fill(null));
                      }}
                      className="w-full px-4 py-3 border-2 text-base font-semibold"
                      style={{ borderColor: '#2D2420', color: '#2D2420' }}
                    >
                      <option value="2">2-in-1 Combo</option>
                      <option value="3">3-in-1 Combo</option>
                    </select>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-semibold text-sm mb-4 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                      SELECT YOUR FLAVORS
                    </h3>
                    <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                      {Array(comboSize).fill(null).map((_, index) => (
                        <div key={index}>
                          <label className="block text-xs font-semibold mb-2" style={{ color: '#2D2420', opacity: 0.7 }}>
                            Flavor {index + 1} *
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            <select
                              value={comboSelections[index]?.name || ''}
                              onChange={(e) => {
                                const selected = brownieTypes.find(b => b.name === e.target.value);
                                const newSelections = [...comboSelections];
                                newSelections[index] = selected ? { ...selected, weight: '250gm' } : null;
                                setComboSelections(newSelections);
                              }}
                              className="px-3 py-2 border-2 text-sm"
                              style={{ borderColor: '#2D2420', color: '#2D2420' }}
                            >
                              <option value="">Choose flavor...</option>
                              {brownieTypes.map((brownie, i) => (
                                <option key={i} value={brownie.name}>
                                  {brownie.name}
                                </option>
                              ))}
                            </select>
                            <select
                              value={comboSelections[index]?.weight || '250gm'}
                              onChange={(e) => {
                                if (comboSelections[index]) {
                                  const newSelections = [...comboSelections];
                                  newSelections[index] = { ...newSelections[index], weight: e.target.value };
                                  setComboSelections(newSelections);
                                }
                              }}
                              className="px-3 py-2 border-2 text-sm"
                              style={{ borderColor: '#2D2420', color: '#2D2420' }}
                              disabled={!comboSelections[index]}
                            >
                              <option value="250gm">250gm</option>
                              <option value="500gm">500gm</option>
                              <option value="1kg">1kg</option>
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quantity for Combo */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-sm mb-4 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                      NUMBER OF COMBOS
                    </h3>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="interactive w-12 h-12 flex items-center justify-center font-bold text-xl transition-all hover:scale-110"
                        style={{
                          backgroundColor: '#F9F7F2',
                          color: '#2D2420',
                          border: '2px solid #2D2420'
                        }}
                      >
                        −
                      </button>
                      <span className="text-2xl font-bold w-12 text-center" style={{ color: '#2D2420' }}>
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="interactive w-12 h-12 flex items-center justify-center font-bold text-xl transition-all hover:scale-110"
                        style={{
                          backgroundColor: '#F9F7F2',
                          color: '#2D2420',
                          border: '2px solid #2D2420'
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* REGULAR PRODUCTS - Standard Weight & Quantity */}
              {!selectedProduct.type && selectedProduct.weights && (
                <>
                  {/* Hide weight selection for chocolate bars & cakes (choco-) */}
                  {!selectedProduct.id?.startsWith('choco-') && (
                    <div className="mb-8">
                      <h3 className="font-semibold text-sm mb-4 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                        SELECT WEIGHT
                      </h3>
                      <div className="grid grid-cols-3 gap-3">
                        {selectedProduct.weights.map((weight, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedWeight(weight)}
                            className={`interactive px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                              selectedWeight?.label === weight.label ? 'scale-105' : ''
                            }`}
                            style={{
                              backgroundColor: selectedWeight?.label === weight.label ? '#C66C49' : 'transparent',
                              color: selectedWeight?.label === weight.label ? '#F9F7F2' : '#2D2420',
                              border: `2px solid ${selectedWeight?.label === weight.label ? '#C66C49' : '#2D2420'}`
                            }}
                          >
                            {weight.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Egg/Eggless Selection for Fusion Brownies (except Muttai Mittai) */}
                  {selectedProduct.id?.startsWith('fusion-') && 
                   selectedProduct.name !== 'Muttai Mittai Magic' && 
                   selectedProduct.originalName !== 'Muttai Mittai' && (
                    <div className="mb-8">
                      <h3 className="font-semibold text-sm mb-4 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                        SELECT TYPE
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setFusionEggType('egg')}
                          className={`interactive px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                            fusionEggType === 'egg' ? 'scale-105' : ''
                          }`}
                          style={{
                            backgroundColor: fusionEggType === 'egg' ? '#C66C49' : 'transparent',
                            color: fusionEggType === 'egg' ? '#F9F7F2' : '#2D2420',
                            border: `2px solid ${fusionEggType === 'egg' ? '#C66C49' : '#2D2420'}`
                          }}
                        >
                          With Egg
                        </button>
                        <button
                          onClick={() => setFusionEggType('eggless')}
                          className={`interactive px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                            fusionEggType === 'eggless' ? 'scale-105' : ''
                          }`}
                          style={{
                            backgroundColor: fusionEggType === 'eggless' ? '#C66C49' : 'transparent',
                            color: fusionEggType === 'eggless' ? '#F9F7F2' : '#2D2420',
                            border: `2px solid ${fusionEggType === 'eggless' ? '#C66C49' : '#2D2420'}`
                          }}
                        >
                          Eggless
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mb-8">
                    <h3 className="font-semibold text-sm mb-4 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                      QUANTITY
                    </h3>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="interactive w-12 h-12 flex items-center justify-center font-bold text-xl transition-all hover:scale-110"
                        style={{
                          backgroundColor: '#F9F7F2',
                          color: '#2D2420',
                          border: '2px solid #2D2420'
                        }}
                      >
                        −
                      </button>
                      <span className="text-2xl font-bold w-12 text-center" style={{ color: '#2D2420' }}>
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="interactive w-12 h-12 flex items-center justify-center font-bold text-xl transition-all hover:scale-110"
                        style={{
                          backgroundColor: '#F9F7F2',
                          color: '#2D2420',
                          border: '2px solid #2D2420'
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Custom Message for Special Occasions (old products) */}
                  {selectedProduct.id?.startsWith('special-') && (
                    <div className="mb-8">
                      <h3 className="font-semibold text-sm mb-2 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                        SPECIAL CUSTOMIZATION (OPTIONAL)
                      </h3>
                      <p className="text-xs mb-3" style={{ color: '#2D2420', opacity: 0.6 }}>
                        Add your custom message, name, or special requests for this occasion
                      </p>
                      <textarea
                        value={customMessage}
                        onChange={(e) => setCustomMessage(e.target.value)}
                        placeholder="e.g., 'Happy Birthday Sarah!', 'With extra chocolate', '25th Anniversary', etc."
                        className="w-full px-4 py-3 border-2 resize-none text-sm"
                        style={{
                          borderColor: '#2D2420',
                          color: '#2D2420',
                          fontFamily: 'inherit'
                        }}
                        rows="3"
                      />
                    </div>
                  )}
                </>
              )}

              {/* Ingredients - Show for non-slab items */}
              {!selectedProduct.type && (
                <div className="mb-8">
                  <h3 className="font-semibold text-sm mb-2 tracking-wider" style={{ color: '#2D2420', opacity: 0.5 }}>
                    INGREDIENTS
                  </h3>
                  <p className="text-sm" style={{ color: '#2D2420' }}>
                    {selectedProduct.ingredients}
                  </p>
                </div>
              )}
            </div>

            {/* Price and Add to Cart */}
            <div>
              {selectedProduct.type === 'slab' ? (
                <>
                  <div className="mb-6 p-4 bg-cream">
                    <p className="text-sm font-semibold mb-1" style={{ color: '#2D2420' }}>
                      Custom Order Request
                    </p>
                    <p className="text-xs" style={{ color: '#2D2420', opacity: 0.7 }}>
                      We'll contact you with pricing based on your requirements
                    </p>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    disabled={!slabDetails.occasion || !slabDetails.size || !slabDetails.flavors}
                    className="interactive w-full py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: '#C66C49',
                      color: '#F9F7F2'
                    }}
                  >
                    REQUEST CUSTOM QUOTE
                  </button>
                </>
              ) : selectedProduct.type === 'single' ? (
                <>
                  <div className="mb-6 p-4 bg-cream">
                    <p className="text-sm font-semibold mb-1" style={{ color: '#2D2420' }}>
                      Custom Order Request
                    </p>
                    <p className="text-xs" style={{ color: '#2D2420', opacity: 0.7 }}>
                      We'll contact you with pricing based on brownie type and quantity
                    </p>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="interactive w-full py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
                    style={{
                      backgroundColor: '#C66C49',
                      color: '#F9F7F2'
                    }}
                  >
                    REQUEST CUSTOM QUOTE
                  </button>
                </>
              ) : selectedProduct.type === 'combo' ? (
                <>
                  <div className="mb-6 p-4 bg-cream">
                    <p className="text-sm font-semibold mb-1" style={{ color: '#2D2420' }}>
                      Combo Order Request
                    </p>
                    <p className="text-xs" style={{ color: '#2D2420', opacity: 0.7 }}>
                      We'll contact you with pricing based on your flavor selections
                    </p>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    disabled={comboSelections.some(s => !s)}
                    className="interactive w-full py-4 text-lg font-semibold transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      backgroundColor: '#C66C49',
                      color: '#F9F7F2'
                    }}
                  >
                    REQUEST COMBO QUOTE
                  </button>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-3xl font-bold" style={{ color: '#C66C49' }}>
                      ₹{selectedWeight ? selectedWeight.price * quantity : selectedProduct.price}
                    </span>
                    <span className="text-sm" style={{ color: '#2D2420', opacity: 0.6 }}>
                      {selectedWeight?.label || selectedProduct.weight}
                    </span>
                  </div>
                  <button
                    onClick={handleAddToCart}
                    className="interactive w-full py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
                    style={{
                      backgroundColor: '#C66C49',
                      color: '#F9F7F2'
                    }}
                  >
                    ADD TO CART
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
