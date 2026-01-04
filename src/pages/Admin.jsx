import React, { useState, useEffect } from 'react';
import { auth, db } from '../firebase/config';
import { signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, getDocs, query, orderBy, updateDoc, doc } from 'firebase/firestore';
import { MENU_CATEGORIES } from '../data/menuData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { LogOut, Users, ShoppingBag, TrendingUp, Package } from 'lucide-react';

// Test credentials for demo
const TEST_ADMIN = {
  email: 'admin@a3brownies.com',
  password: 'admin123',
  uid: 'test-admin-uid',
  displayName: 'Admin User'
};

const ADMIN_UID = TEST_ADMIN.uid; // Use test admin UID for demo

const Admin = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: '',
    description: '',
    basePrice: '',
    sizes: [{ weight: '', price: '' }],
    img: '',
    inStock: true
  });

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
      
      if (currentUser) {
        // Check if user is admin
        if (currentUser.uid === ADMIN_UID) {
          // Admin user - load admin data
          fetchData();
          loadProducts();
        } else {
          // Regular user - redirect to home page
          window.location.href = '/';
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const loadProducts = () => {
    // Load products from menuData
    const allProducts = [];
    Object.keys(MENU_CATEGORIES).forEach(categoryKey => {
      MENU_CATEGORIES[categoryKey].items.forEach(item => {
        allProducts.push({
          ...item,
          category: MENU_CATEGORIES[categoryKey].name,
          id: item.id || `${categoryKey}-${item.name.replace(/\s+/g, '-').toLowerCase()}`,
          // Ensure price is available (either direct price or from weights array)
          price: item.price || (item.weights && item.weights[0] ? item.weights[0].price : 0),
          sizes: item.weights || []
        });
      });
    });
    setProducts(allProducts);
  };

  const fetchData = async () => {
    try {
      // Fetch orders
      const ordersQuery = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      const ordersSnapshot = await getDocs(ordersQuery);
      const ordersData = ordersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setOrders(ordersData);

      // Fetch users
      const usersSnapshot = await getDocs(collection(db, 'users'));
      const usersData = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUsers(usersData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };


  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    
    // Check for test credentials first
    if (email === TEST_ADMIN.email && password === TEST_ADMIN.password) {
      // Simulate test admin login
      const adminUser = {
        uid: TEST_ADMIN.uid,
        email: TEST_ADMIN.email,
        displayName: TEST_ADMIN.displayName
      };
      setUser(adminUser);
      setEmail('');
      setPassword('');
      // Load products and data for test admin
      loadProducts();
      fetchData();
      return;
    }
    
    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
        // Store user details in localStorage
        const userDetails = {
          name,
          email,
          location,
          phoneNumber
        };
        localStorage.setItem('userDetails', JSON.stringify(userDetails));
        setName('');
        setLocation('');
        setPhoneNumber('');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      setEmail('');
      setPassword('');
    } catch (error) {
      console.error('Email login error:', error);
      setLoginError(error.message || 'Login failed');
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleAddProduct = () => {
    setIsAddingProduct(true);
    setEditingProduct(null);
    setProductForm({
      name: '',
      category: '',
      description: '',
      basePrice: '',
      sizes: [{ weight: '', price: '' }],
      img: '',
      inStock: true
    });
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setIsAddingProduct(true);
    setProductForm({
      name: product.name,
      category: product.category,
      description: product.desc || '',
      basePrice: product.price || '',
      sizes: product.weights && product.weights.length > 0 
        ? product.weights.map(w => ({ weight: w.label, price: w.price }))
        : [{ weight: '', price: '' }],
      img: product.img || '',
      inStock: product.inStock !== false
    });
  };

  const handleSaveProduct = () => {
    // In a real app, this would save to database
    alert(`Product ${editingProduct ? 'updated' : 'added'} successfully!\n\nNote: This is a demo. In production, this would update the database.`);
    setIsAddingProduct(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (productId) => {
    if (confirm('Are you sure you want to delete this product?')) {
      alert('Product deleted successfully!\n\nNote: This is a demo. In production, this would update the database.');
      loadProducts();
    }
  };

  const addSizeField = () => {
    setProductForm(prev => ({
      ...prev,
      sizes: [...prev.sizes, { weight: '', price: '' }]
    }));
  };

  const updateSize = (index, field, value) => {
    const newSizes = [...productForm.sizes];
    newSizes[index][field] = value;
    setProductForm(prev => ({ ...prev, sizes: newSizes }));
  };

  const removeSize = (index) => {
    setProductForm(prev => ({
      ...prev,
      sizes: prev.sizes.filter((_, i) => i !== index)
    }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F9F7F2' }}>
        <p className="text-xl" style={{ color: '#2D2420' }}>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#F9F7F2' }}>
        <div className="bg-white p-6 sm:p-8 shadow-2xl max-w-md w-full relative">
          {/* Back to Home Button */}
          <button
            onClick={() => window.location.href = '/'}
            className="absolute top-4 left-4 flex items-center gap-2 px-4 py-2 text-sm font-semibold hover:bg-gray-100 transition-colors"
            style={{ color: '#2D2420' }}
          >
            <span>←</span> Back to Home
          </button>

          <div className="text-center mb-6 sm:mb-8 mt-8 sm:mt-10">
            <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2" style={{ color: '#2D2420' }}>
              {isSignup ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed px-2" style={{ color: '#2D2420', opacity: 0.7 }}>
              {isSignup 
                ? 'Sign up once and enjoy faster checkouts! Your details will be saved for future orders.' 
                : 'Login to auto-fill your details at checkout and enjoy a seamless ordering experience.'}
            </p>
          </div>

          {/* Email/Password Login Form */}
          <form onSubmit={handleEmailLogin} className="mb-6">
            {isSignup && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full px-4 py-3 border-2 focus:outline-none focus:border-amber"
                    style={{ borderColor: '#2D2420', color: '#2D2420' }}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 border-2 focus:outline-none focus:border-amber"
                    style={{ borderColor: '#2D2420', color: '#2D2420' }}
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City, State"
                    className="w-full px-4 py-3 border-2 focus:outline-none focus:border-amber"
                    style={{ borderColor: '#2D2420', color: '#2D2420' }}
                    required
                  />
                </div>
              </>
            )}
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 border-2 focus:outline-none focus:border-amber"
                style={{ borderColor: '#2D2420', color: '#2D2420' }}
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border-2 focus:outline-none focus:border-amber"
                  style={{ borderColor: '#2D2420', color: '#2D2420' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold hover:opacity-70"
                  style={{ color: '#C66C49' }}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {loginError && (
              <p className="text-red-600 text-sm mb-4">{loginError}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 font-semibold mb-3 transition-all hover:scale-105"
              style={{ backgroundColor: '#C66C49', color: '#F9F7F2' }}
            >
              {isSignup ? 'SIGN UP' : 'LOGIN'}
            </button>

            <button
              type="button"
              onClick={() => setIsSignup(!isSignup)}
              className="w-full text-sm hover:underline"
              style={{ color: '#2D2420', opacity: 0.7 }}
            >
              {isSignup ? 'Already have an account? Login' : "Don't have an account? Sign up"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // If user is not admin, don't render anything (already redirected in useEffect)
  if (user && user.uid !== ADMIN_UID) {
    return null;
  }

  // Calculate stats
  const totalRevenue = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);
  const totalOrders = orders.length;
  const totalUsers = users.length;

  // Brownie preferences data
  const brownieData = Object.values(MENU_CATEGORIES).flatMap(cat => 
    cat.items.map(item => ({ name: item.name, value: Math.floor(Math.random() * 100) }))
  ).slice(0, 8);

  const COLORS = ['#C66C49', '#2D2420', '#F9F7F2', '#3E2723', '#D4886F', '#4A3C38', '#E8DED3', '#5A4842'];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F9F7F2' }}>
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="font-display text-3xl font-bold" style={{ color: '#2D2420' }}>
            A3 Brownies Admin
          </h1>
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.location.href = '/'}
              className="flex items-center gap-2 px-4 py-2 border-2 transition-all hover:scale-105"
              style={{ borderColor: '#2D2420', color: '#2D2420' }}
            >
              <Package size={18} />
              Back to Site
            </button>
            <span className="flex items-center gap-2" style={{ color: '#2D2420' }}>
              <Users size={18} />
              Admin
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 transition-all hover:scale-105"
              style={{ backgroundColor: '#C66C49', color: '#F9F7F2' }}
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="border-t" style={{ borderColor: 'rgba(45, 36, 32, 0.1)' }}>
          <div className="max-w-7xl mx-auto px-6 flex gap-8">
            <TabButton 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')}
              icon={<TrendingUp size={18} />}
              label="Dashboard"
            />
            <TabButton 
              active={activeTab === 'orders'} 
              onClick={() => setActiveTab('orders')}
              icon={<ShoppingBag size={18} />}
              label="Orders"
            />
            <TabButton 
              active={activeTab === 'users'} 
              onClick={() => setActiveTab('users')}
              icon={<Users size={18} />}
              label="Users"
            />
            <TabButton 
              active={activeTab === 'products'} 
              onClick={() => setActiveTab('products')}
              icon={<Package size={18} />}
              label="Products"
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTab === 'dashboard' && <DashboardTab orders={orders} users={users} products={products} />}
        {activeTab === 'orders' && <OrdersTab orders={orders} />}
        {activeTab === 'users' && <UsersTab users={users} />}
        {activeTab === 'products' && (
          <ProductsTab 
            products={products} 
            onAdd={handleAddProduct}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
          />
        )}
      </div>

      {/* Product Form Modal */}
      {isAddingProduct && (
        <ProductFormModal
          product={editingProduct}
          productForm={productForm}
          setProductForm={setProductForm}
          onSave={handleSaveProduct}
          onCancel={() => setIsAddingProduct(false)}
          addSizeField={addSizeField}
          updateSize={updateSize}
          removeSize={removeSize}
        />
      )}
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 py-4 px-2 border-b-2 transition-all ${
      active ? 'border-amber' : 'border-transparent'
    }`}
    style={{ color: active ? '#C66C49' : '#2D2420', opacity: active ? 1 : 0.6 }}
  >
    {icon}
    {label}
  </button>
);

const DashboardTab = ({ orders, users, products }) => {
  const totalRevenue = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);
  const pendingOrders = orders.filter(o => o.status === 'pending' || !o.status).length;

  const brownieData = products.slice(0, 8).map(item => ({ 
    name: item.name, 
    value: Math.floor(Math.random() * 100) 
  }));

  const COLORS = ['#C66C49', '#2D2420', '#F9F7F2', '#3E2723', '#D4886F', '#4A3C38', '#E8DED3', '#5A4842'];

  return (
    <>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <StatCard
          icon={<ShoppingBag size={32} />}
          title="Total Orders"
          value={orders.length}
          color="#C66C49"
        />
        <StatCard
          icon={<Users size={32} />}
          title="Total Users"
          value={users.length}
          color="#2D2420"
        />
        <StatCard
          icon={<TrendingUp size={32} />}
          title="Total Revenue"
          value={`₹${totalRevenue.toLocaleString()}`}
          color="#C66C49"
        />
        <StatCard
          icon={<Package size={32} />}
          title="Pending Orders"
          value={pendingOrders}
          color="#2D2420"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 shadow-lg">
          <h2 className="font-display text-2xl font-bold mb-6" style={{ color: '#2D2420' }}>
            Popular Brownies
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={brownieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name }) => name.split(' ')[0]}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {brownieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 shadow-lg">
          <h2 className="font-display text-2xl font-bold mb-6" style={{ color: '#2D2420' }}>
            Weekly Sales
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[
              { name: 'Mon', sales: 40 },
              { name: 'Tue', sales: 55 },
              { name: 'Wed', sales: 65 },
              { name: 'Thu', sales: 50 },
              { name: 'Fri', sales: 80 },
              { name: 'Sat', sales: 95 },
              { name: 'Sun', sales: 75 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sales" fill="#C66C49" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
};

const OrdersTab = ({ orders }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (order.customerName && order.customerName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-3xl font-bold" style={{ color: '#2D2420' }}>
          Orders Management
        </h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search by order ID or customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border-2 w-64"
            style={{ borderColor: '#2D2420', color: '#2D2420' }}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border-2"
            style={{ borderColor: '#2D2420', color: '#2D2420' }}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="placed">Placed</option>
            <option value="completed">Completed</option>
          </select>
          <button
            onClick={() => {}}
            className="px-4 py-2 transition-all hover:scale-105"
            style={{ backgroundColor: '#C66C49', color: '#F9F7F2' }}
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white p-12 shadow-lg text-center">
            <p style={{ color: '#2D2420', opacity: 0.5 }}>No orders found</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div key={order.id} className="bg-white p-6 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-display text-xl font-bold mb-2" style={{ color: '#2D2420' }}>
                    {order.id}
                  </h3>
                  <p className="text-sm" style={{ color: '#2D2420', opacity: 0.6 }}>
                    {order.createdAt ? new Date(order.createdAt.seconds * 1000).toLocaleString() : 'N/A'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-bold mb-2" style={{ color: '#C66C49' }}>
                    ₹{order.totalPrice}
                  </p>
                  <select
                    value={order.status || 'pending'}
                    onChange={(e) => {}}
                    className="px-3 py-1 text-sm rounded-full"
                    style={{ backgroundColor: '#C66C49', color: '#F9F7F2' }}
                  >
                    <option value="pending">Pending</option>
                    <option value="placed">Placed</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>
              
              <div className="border-t pt-4 mb-4" style={{ borderColor: 'rgba(45, 36, 32, 0.1)' }}>
                <p className="text-sm font-semibold mb-1" style={{ color: '#2D2420' }}>Customer: {order.customerName || 'N/A'}</p>
                <p className="text-sm" style={{ color: '#2D2420', opacity: 0.7 }}>Email: {order.customerEmail || 'N/A'}</p>
                <p className="text-sm" style={{ color: '#2D2420', opacity: 0.7 }}>Phone: {order.customerPhone || 'N/A'}</p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold" style={{ color: '#2D2420' }}>Items: {order.items?.length || 0}</p>
                {order.items?.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm" style={{ color: '#2D2420' }}>
                    <span>{item.name} {item.size && `(${item.size})`}</span>
                    <span>Qty: {item.quantity} × ₹{item.price} each</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  className="px-4 py-2 text-sm transition-all hover:scale-105"
                  style={{ backgroundColor: '#2D2420', color: '#F9F7F2' }}
                >
                  Update
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

const UsersTab = ({ users }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(user =>
    user.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-3xl font-bold" style={{ color: '#2D2420' }}>
          Users Management
        </h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border-2 w-64"
            style={{ borderColor: '#2D2420', color: '#2D2420' }}
          />
          <button
            onClick={() => {}}
            className="px-4 py-2 transition-all hover:scale-105"
            style={{ backgroundColor: '#C66C49', color: '#F9F7F2' }}
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.length === 0 ? (
          <div className="col-span-full bg-white p-12 shadow-lg text-center">
            <p style={{ color: '#2D2420', opacity: 0.5 }}>No users found</p>
          </div>
        ) : (
          filteredUsers.map((user) => (
            <div key={user.id} className="bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold"
                     style={{ backgroundColor: '#C66C49', color: '#F9F7F2' }}>
                  {(user.displayName || user.email || 'U')[0].toUpperCase()}
                </div>
              </div>
              <h3 className="font-display text-xl font-bold text-center mb-2" style={{ color: '#2D2420' }}>
                {user.displayName || 'Anonymous'}
              </h3>
              <p className="text-sm text-center mb-4" style={{ color: '#2D2420', opacity: 0.7 }}>
                {user.email}
              </p>
              {user.phoneNumber && (
                <p className="text-sm text-center mb-4 flex items-center justify-center gap-2" style={{ color: '#2D2420' }}>
                  <Package size={14} />
                  {user.phoneNumber}
                </p>
              )}
              <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t" style={{ borderColor: 'rgba(45, 36, 32, 0.1)' }}>
                <div className="text-center">
                  <p className="text-2xl font-bold" style={{ color: '#C66C49' }}>
                    {user.orderHistory?.length || 0}
                  </p>
                  <p className="text-xs" style={{ color: '#2D2420', opacity: 0.7 }}>Orders</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold" style={{ color: '#C66C49' }}>
                    ₹{user.totalSpent || 0}
                  </p>
                  <p className="text-xs" style={{ color: '#2D2420', opacity: 0.7 }}>Spent</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

const ProductsTab = ({ products, onAdd, onEdit, onDelete }) => {
  return (
    <>
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-3xl font-bold" style={{ color: '#2D2420' }}>
          Products Management
        </h2>
        <button
          onClick={onAdd}
          className="px-6 py-3 font-semibold transition-all hover:scale-105"
          style={{ backgroundColor: '#2D2420', color: '#F9F7F2' }}
        >
          Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
            <div className="relative h-48 bg-gray-200">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                }}
              />
              <div className="absolute top-2 right-2">
                {product.inStock !== false ? (
                  <span className="px-2 py-1 text-xs rounded-full" style={{ backgroundColor: '#4CAF50', color: 'white' }}>
                    ✓ Available
                  </span>
                ) : (
                  <span className="px-2 py-1 text-xs rounded-full" style={{ backgroundColor: '#F44336', color: 'white' }}>
                    ✗ Out of Stock
                  </span>
                )}
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="font-display text-lg font-bold mb-1" style={{ color: '#2D2420' }}>
                {product.name}
              </h3>
              <p className="text-sm mb-3" style={{ color: '#C66C49' }}>
                {product.category}
              </p>
              
              <div className="mb-3">
                <p className="text-sm font-semibold mb-1" style={{ color: '#2D2420' }}>
                  ₹{product.price} <span className="text-xs opacity-60">({product.weights?.[0]?.label || product.weight || '250gm'})</span>
                </p>
                {product.weights && product.weights.length > 1 && (
                  <p className="text-xs" style={{ color: '#2D2420', opacity: 0.6 }}>
                    Available: {product.weights.map(s => s.label).join(', ')}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(product)}
                  className="flex-1 px-3 py-2 text-sm font-semibold transition-all hover:scale-105 flex items-center justify-center gap-1"
                  style={{ backgroundColor: '#2D2420', color: '#F9F7F2' }}
                >
                  <Package size={14} />
                  Edit Product
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

const ProductFormModal = ({ product, productForm, setProductForm, onSave, onCancel, addSizeField, updateSize, removeSize }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 shadow-2xl">
        <h2 className="font-display text-3xl font-bold mb-6" style={{ color: '#2D2420' }}>
          {product ? 'Edit Product' : 'Add New Product'}
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>Product Name</label>
            <input
              type="text"
              value={productForm.name}
              onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 border-2"
              style={{ borderColor: '#2D2420', color: '#2D2420' }}
              placeholder="e.g., Triple Chocolate Brownie"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>Category</label>
            <select
              value={productForm.category}
              onChange={(e) => setProductForm(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-4 py-3 border-2"
              style={{ borderColor: '#2D2420', color: '#2D2420' }}
            >
              <option value="">Select Category</option>
              <option value="Classic Brownies">Classic Brownies</option>
              <option value="Eggless Brownies">Eggless Brownies</option>
              <option value="Healthy Options">Healthy Options</option>
              <option value="Blondie Brownies">Blondie Brownies</option>
              <option value="Fusion Delights">Fusion Delights</option>
              <option value="Cookies">Cookies</option>
              <option value="Cupcakes">Cupcakes</option>
              <option value="Chocolate Bars & Cakes">Chocolate Bars & Cakes</option>
              <option value="Special Occasions">Special Occasions</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>Description</label>
            <textarea
              value={productForm.description}
              onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-3 border-2"
              style={{ borderColor: '#2D2420', color: '#2D2420' }}
              rows="3"
              placeholder="Describe your product..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>Product Image</label>
            <div className="space-y-2">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    // In production, upload to Firebase Storage
                    // For now, create a local URL
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setProductForm(prev => ({ ...prev, img: reader.result }));
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="w-full px-4 py-3 border-2"
                style={{ borderColor: '#2D2420', color: '#2D2420' }}
              />
              {productForm.img && (
                <div className="mt-2">
                  <img src={productForm.img} alt="Preview" className="h-32 object-cover border-2" style={{ borderColor: '#2D2420' }} />
                </div>
              )}
              <input
                type="text"
                value={productForm.img}
                onChange={(e) => setProductForm(prev => ({ ...prev, img: e.target.value }))}
                className="w-full px-4 py-2 border-2 text-sm"
                style={{ borderColor: '#2D2420', color: '#2D2420' }}
                placeholder="Or paste image URL: /brownie images webp/classic.webp"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2" style={{ color: '#2D2420' }}>Sizes & Prices</label>
            {productForm.sizes.map((size, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={size.weight}
                  onChange={(e) => updateSize(index, 'weight', e.target.value)}
                  className="flex-1 px-4 py-2 border-2"
                  style={{ borderColor: '#2D2420', color: '#2D2420' }}
                  placeholder="Weight (e.g., 250gm)"
                />
                <input
                  type="number"
                  value={size.price}
                  onChange={(e) => updateSize(index, 'price', e.target.value)}
                  className="flex-1 px-4 py-2 border-2"
                  style={{ borderColor: '#2D2420', color: '#2D2420' }}
                  placeholder="Price (₹)"
                />
                {productForm.sizes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSize(index)}
                    className="px-3 py-2"
                    style={{ backgroundColor: '#F44336', color: 'white' }}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addSizeField}
              className="text-sm px-3 py-1 border-2"
              style={{ borderColor: '#C66C49', color: '#C66C49' }}
            >
              + Add Size
            </button>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="inStock"
              checked={productForm.inStock}
              onChange={(e) => setProductForm(prev => ({ ...prev, inStock: e.target.checked }))}
              className="w-5 h-5"
            />
            <label htmlFor="inStock" className="text-sm font-semibold" style={{ color: '#2D2420' }}>
              In Stock
            </label>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={onSave}
            className="flex-1 px-6 py-3 font-semibold transition-all hover:scale-105"
            style={{ backgroundColor: '#C66C49', color: '#F9F7F2' }}
          >
            {product ? 'Update Product' : 'Add Product'}
          </button>
          <button
            onClick={onCancel}
            className="flex-1 px-6 py-3 font-semibold border-2 transition-all hover:scale-105"
            style={{ borderColor: '#2D2420', color: '#2D2420' }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, color }) => {
  return (
    <div className="bg-white p-6 shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div style={{ color }}>{icon}</div>
      </div>
      <h3 className="text-sm font-semibold mb-2" style={{ color: '#2D2420', opacity: 0.7 }}>
        {title}
      </h3>
      <p className="font-display text-3xl font-bold" style={{ color }}>
        {value}
      </p>
    </div>
  );
};

export default Admin;
