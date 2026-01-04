# A3 Brownies - "The Flecto Edition"

A premium, high-performance brownie e-commerce website built with React, GSAP, and advanced animations.

## 🎨 Features

### Design & Animations
- **Loading Sequence**: Animated 0-100% counter with floating "unbaked" SVG illustrations
- **Custom Cursor**: Interactive 8px dot that expands to 60px circle on hover
- **Smooth Scrolling**: Lenis smooth scroll with inertia physics
- **Hero Section**: Asymmetric layout with morphing SVG blob and parallax effects
- **70/30 Menu Layout**: Sticky sidebar navigation with product grid
- **3D Card Tilt**: Mouse-responsive 3D perspective transforms on product cards
- **GSAP Flip Animations**: Seamless product modal transitions
- **Vertical Shearing Reviews**: 3-column layout with differential scroll speeds
- **Bento Grid**: Imploding animation with internal parallax effects

### E-Commerce Features
- Product browsing with multiple categories
- Dynamic weight selection (250gm, 500gm, 1kg)
- Shopping cart with quantity management
- WhatsApp checkout integration
- Firebase authentication (Google login)
- Admin dashboard with analytics

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- Firebase account (for backend)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Firebase**
   - Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
   - Enable Google Authentication
   - Create Firestore database
   - Copy your Firebase config and update `src/firebase/config.js`:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_AUTH_DOMAIN",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_STORAGE_BUCKET",
     messagingSenderId: "YOUR_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

3. **Update Admin UID**
   - After logging in with Google, copy your Firebase UID from Firebase Console > Authentication
   - Update `ADMIN_UID` in `src/pages/Admin.jsx`

4. **Update WhatsApp Number**
   - In `src/components/Cart.jsx`, replace the phone number:
   ```javascript
   const phoneNumber = '919876543210'; // Your WhatsApp number with country code
   ```

5. **Add Your Images**
   - Place all product images in `/public/Product images/`
   - Add hero image as `/public/hero-brownie.jpg`
   - Add kitchen photo as `/public/kitchen.jpg`
   - (Optional) Add chocolate pour video as `/public/chocolate-pour.mp4`

### Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── About.jsx          # Bento grid section
│   ├── Cart.jsx           # Shopping cart sidebar
│   ├── CustomCursor.jsx   # Custom cursor implementation
│   ├── Footer.jsx         # Footer component
│   ├── Hero.jsx           # Hero section with parallax
│   ├── Loader.jsx         # Loading sequence animation
│   ├── Menu.jsx           # 70/30 menu layout
│   ├── ProductModal.jsx   # Product detail modal
│   ├── Reviews.jsx        # Vertical shearing reviews
│   └── SmoothScroll.jsx   # Lenis smooth scroll wrapper
├── context/
│   └── CartContext.jsx    # Cart state management
├── data/
│   └── menuData.js        # Product and review data
├── firebase/
│   └── config.js          # Firebase configuration
├── pages/
│   └── Admin.jsx          # Admin dashboard
├── App.jsx
├── main.jsx
└── index.css
```

## 🎨 Color Palette

- **Cream White**: `#F9F7F2` (Background)
- **Charcoal Brown**: `#2D2420` (Primary text/UI)
- **Burnt Amber**: `#C66C49` (Accents/CTAs)
- **Deep Chocolate**: `#3E2723` (Loader overlay)

## 🔧 Technologies Used

- **React 18** - UI framework
- **Vite** - Build tool
- **GSAP** - Animation library
- **Lenis** - Smooth scroll
- **Firebase** - Authentication & database
- **Tailwind CSS** - Styling
- **Recharts** - Admin dashboard charts
- **Lucide React** - Icons

## 📱 Responsive Design

- Desktop: Full 70/30 menu layout with sticky sidebar
- Mobile: Horizontal scrolling category tabs, stacked layout

## 🔐 Admin Dashboard

Access at `/admin` (requires Google login with authorized UID)

Features:
- Order management and tracking
- User analytics
- Sales charts (bar and pie charts)
- Revenue tracking
- Recent orders table

## 🛒 WhatsApp Checkout Flow

1. User adds items to cart
2. Clicks "CHECKOUT VIA WHATSAPP"
3. Order details formatted as message
4. Redirected to WhatsApp with pre-filled message
5. Customer confirms order via WhatsApp

## 📝 Customization

### Adding New Products

Edit `src/data/menuData.js`:

```javascript
{
  id: "unique-id",
  name: "Product Name",
  originalName: "Original Name",
  price: 225,
  img: "/Product images/image.jpg",
  desc: "Description",
  weight: "250gm",
  ingredients: "List of ingredients",
  weights: [
    { label: "250gm", price: 225 },
    { label: "500gm", price: 400 }
  ]
}
```

### Modifying Animations

Animation configurations are in individual component files using GSAP:
- Loader: `src/components/Loader.jsx`
- Hero: `src/components/Hero.jsx`
- Reviews: `src/components/Reviews.jsx`
- About: `src/components/About.jsx`

## 🌐 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project in Vercel
3. Deploy

### Netlify
1. Build: `npm run build`
2. Publish directory: `dist`

## 📄 License

Private project for A3 Brownies

## 🙏 Credits

Design System: "The Flecto Edition"
Fonts: Playfair Display, Manrope (Google Fonts)
Icons: Lucide React

---

**Built with ❤️ and chocolate**
