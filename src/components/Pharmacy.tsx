import React, { useState } from 'react';
import { ShoppingCart, Search, Plus, Minus, Trash2, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Pharmacy: React.FC = () => {
  const { cart, addToCart, removeFromCart, updateCartQty, clearCart } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [rxConfirmed, setRxConfirmed] = useState(false);

  const categories = ['All', 'Pain Relief', 'Vitamins', 'Antibiotics', 'Cold & Flu', 'Chronic Care', 'Digestion'];

  const medicines = [
    { id: 'm_1', name: 'Paracetamol 500mg', category: 'Pain Relief', price: 40.00, requiresPrescription: false, desc: 'Fever reducer and general pain reliever.' },
    { id: 'm_2', name: 'Vitamin C 1000mg', category: 'Vitamins', price: 180.00, requiresPrescription: false, desc: 'Immune support antioxidant dietary supplement.' },
    { id: 'm_3', name: 'Amoxicillin 250mg', category: 'Antibiotics', price: 110.00, requiresPrescription: true, desc: 'Broad-spectrum penicillin antibiotic for bacterial infections.' },
    { id: 'm_4', name: 'Ibuprofen 400mg', category: 'Pain Relief', price: 65.00, requiresPrescription: false, desc: 'Nonsteroidal anti-inflammatory drug (NSAID) for inflammation.' },
    { id: 'm_5', name: 'Multivitamins Gummies', category: 'Vitamins', price: 350.00, requiresPrescription: false, desc: 'Daily nutrient gummies supporting physical & cognitive health.' },
    { id: 'm_6', name: 'Cough & Cold Relief Syrup', category: 'Cold & Flu', price: 90.00, requiresPrescription: false, desc: 'Soothing expectorant syrup for cough relief.' },
    { id: 'm_7', name: 'Calcium + Vitamin D3', category: 'Vitamins', price: 220.00, requiresPrescription: false, desc: 'Essential minerals for bone density and joint strength.' },
    { id: 'm_8', name: 'Azithromycin 500mg', category: 'Antibiotics', price: 140.00, requiresPrescription: true, desc: 'Macrolide antibiotic for throat and ear infections.' },
    { id: 'm_9', name: 'Cetirizine 10mg', category: 'Cold & Flu', price: 35.00, requiresPrescription: false, desc: 'Non-drowsy 24h antihistamine for allergies & runny nose.' },
    { id: 'm_10', name: 'Metformin 500mg', category: 'Chronic Care', price: 85.00, requiresPrescription: true, desc: 'Antidiabetic medication for blood glucose level management.' },
    { id: 'm_11', name: 'Atorvastatin 10mg', category: 'Chronic Care', price: 120.00, requiresPrescription: true, desc: 'Statin medication to regulate cholesterol levels.' },
    { id: 'm_12', name: 'Pantoprazole 40mg', category: 'Digestion', price: 75.00, requiresPrescription: false, desc: 'Proton pump inhibitor for acidity and gastroesophageal reflux.' },
    { id: 'm_13', name: 'Oral Rehydration Salts (ORS)', category: 'Digestion', price: 20.00, requiresPrescription: false, desc: 'WHO-formula electrolyte drink powder for dehydration.' },
    { id: 'm_14', name: 'Nasal Decongestant Spray', category: 'Cold & Flu', price: 110.00, requiresPrescription: false, desc: 'Fast-acting nasal spray for sinus block & congestion relief.' },
    { id: 'm_15', name: 'Amlodipine 5mg', category: 'Chronic Care', price: 50.00, requiresPrescription: true, desc: 'Calcium channel blocker for hypertension & angina control.' }
  ];

  const filteredMeds = medicines.filter(med => {
    const matchesCat = selectedCategory === 'All' || med.category === selectedCategory;
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          med.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const requiresRx = cart.some(item => item.requiresPrescription);

  const handleCheckout = () => {
    if (requiresRx && !rxConfirmed) {
      alert('This order contains prescription medications. Please attach/verify your prescription using the check-box before checkout.');
      return;
    }
    setShowCartDrawer(false);
    setShowOrderSuccess(true);
  };

  const handleCloseSuccess = () => {
    setShowOrderSuccess(false);
    clearCart();
    setRxConfirmed(false);
  };

  return (
    <div style={{ paddingBottom: '30px' }}>
      {/* Header */}
      <div className="app-header">
        <h2 className="header-title">Pharmacy Store</h2>
        <button className="btn-icon" style={{ position: 'relative' }} onClick={() => setShowCartDrawer(true)}>
          <ShoppingCart size={20} />
          {cartQty > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: 'var(--primary)',
                color: 'white',
                fontSize: '10px',
                fontWeight: '700',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid white'
              }}
            >
              {cartQty}
            </span>
          )}
        </button>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Search */}
        <div className="search-container" style={{ marginBottom: '16px' }}>
          <div className="search-input-wrapper">
            <Search size={18} className="search-input-icon" />
            <input
              type="text"
              className="search-field"
              placeholder="Search medicine, tablets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Categories */}
        <div className="category-tags">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-tag ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Catalog Grid */}
        <div className="pharmacy-grid">
          {filteredMeds.map(med => (
            <div key={med.id} className="pharmacy-card">
              <div className="med-img-box">
                <span style={{ fontSize: '28px' }}>💊</span>
              </div>
              <h4 className="med-title">{med.name}</h4>
              <p style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '8px', lineHeight: '1.2' }}>{med.desc}</p>
              
              {med.requiresPrescription && (
                <span className="badge badge-warning" style={{ fontSize: '9px', padding: '2px 6px', width: 'fit-content', marginBottom: '8px' }}>
                  Prescription Required
                </span>
              )}
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span className="med-price">₹{med.price.toFixed(2)}</span>
                <button
                  className="btn-icon"
                  style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--primary)', color: 'white' }}
                  onClick={() => addToCart(med)}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Side Drawer Overlay */}
      {showCartDrawer && (
        <>
          <div className="notif-drawer-overlay" onClick={() => setShowCartDrawer(false)} />
          <div className="notif-drawer" style={{ width: '85%' }}>
            <div
              style={{
                padding: '20px 16px',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <h3 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShoppingCart size={20} className="color-primary" /> Shopping Cart
              </h3>
              <button className="btn-icon" onClick={() => setShowCartDrawer(false)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
              {cart.length === 0 ? (
                <div style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  Your shopping cart is empty. Add medicines from the store catalog.
                </div>
              ) : (
                cart.map(item => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 0',
                      borderBottom: '1px solid var(--border)'
                    }}
                  >
                    <div style={{ textAlign: 'left', flex: 1, marginRight: '10px' }}>
                      <h4 style={{ fontSize: '13.5px', marginBottom: '2px' }}>{item.name}</h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--primary)' }}>
                          ₹{(item.price * item.qty).toFixed(2)}
                        </span>
                        {item.requiresPrescription && (
                          <span className="badge badge-warning" style={{ fontSize: '8px', padding: '1px 4px' }}>Rx</span>
                        )}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          backgroundColor: '#f1f5f9',
                          borderRadius: '8px',
                          padding: '2px'
                        }}
                      >
                        <button
                          style={{ border: 'none', background: 'none', padding: '4px', cursor: 'pointer' }}
                          onClick={() => updateCartQty(item.id, -1)}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ padding: '0 8px', fontSize: '13px', fontWeight: '600' }}>{item.qty}</span>
                        <button
                          style={{ border: 'none', background: 'none', padding: '4px', cursor: 'pointer' }}
                          onClick={() => updateCartQty(item.id, 1)}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer' }}
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ padding: '16px', borderTop: '1px solid var(--border)', backgroundColor: '#f8fafc' }}>
                {requiresRx && (
                  <div
                    style={{
                      marginBottom: '16px',
                      padding: '10px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--warning-light)',
                      border: '1px solid rgba(245, 158, 11, 0.2)',
                      textAlign: 'left'
                    }}
                  >
                    <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        style={{ marginTop: '3px' }}
                        checked={rxConfirmed}
                        onChange={(e) => setRxConfirmed(e.target.checked)}
                      />
                      <span style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>
                        I confirm that I have uploaded a valid doctor prescription for prescription items. (Check Records screen)
                      </span>
                    </label>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <span style={{ fontWeight: '600', color: 'var(--text-secondary)' }}>Total:</span>
                  <span style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-primary)' }}>
                    ₹{cartTotal.toFixed(2)}
                  </span>
                </div>

                <button className="btn btn-primary" onClick={handleCheckout}>
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Checkout Success Popup */}
      {showOrderSuccess && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ borderRadius: '24px', textAlign: 'center', padding: '30px 20px', marginBottom: '20px' }}>
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: 'var(--success-light)',
                color: 'var(--success)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px auto'
              }}
            >
              <ShieldCheck size={32} />
            </div>

            <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Order Placed Successfully!</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '24px' }}>
              Your order has been registered and sent to pharmacy dispatch. Standard home delivery will arrive in 2 hours.
            </p>

            <button className="btn btn-primary" onClick={handleCloseSuccess}>
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default Pharmacy;
