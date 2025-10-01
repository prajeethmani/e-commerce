# 🗺️ Leafy Corner Shop - Quick Route Reference

## 📍 All Routes At a Glance

### 🏠 PUBLIC ROUTES (No Login Required)

#### Core Shopping
```
/                      → Home Page (Hero + Featured Products)
/shop                  → All Products (Grid View)
/product/:id           → Product Detail Page
/cart                  → Shopping Cart
/checkout              → Checkout Form
/order-success         → Order Confirmation
```

#### Categories (Dynamic)
```
/category/medicinal-plants              → Medicinal Plants
/category/mini-indoor-plants            → Mini Indoor Plants
/category/decorative-pots               → Decorative Pots
/category/fertilizers-pesticides        → Fertilizers & Pesticides
/category/positive-vibe-plants          → Positive Vibe Plants
/category/natural-care-products         → Natural Care Products
```

#### Information
```
/about                 → About Us Page
/team                  → Our Team
/sustainability        → Sustainability Commitment
/faq                   → Frequently Asked Questions
/shipping-returns      → Shipping & Returns Policy
```

#### Blog
```
/blog                  → Blog Home (All Posts)
/blog/:slug            → Individual Blog Post
```

#### Contact
```
/contact               → Contact Form + Info
```

---

### 🔐 PROTECTED ROUTES (Login Required)

#### Authentication
```
/login                 → Login Page
/register              → Registration Page
```

#### User Account
```
/dashboard             → User Dashboard (Overview)
/my-orders             → Order History
/wishlist              → Saved Items (Favorites)
```

---

### 👨‍💼 ADMIN ROUTES (Admin Login Required)

#### Admin Panel
```
/admin                 → Admin Dashboard (Stats & Overview)
/admin/products        → Product Management (CRUD)
/admin/categories      → Category Management
/admin/orders          → Order Management (Status Updates)
/admin/users           → User Management
/admin/blogs           → Blog Post Management
/admin/settings        → Store Settings
```

---

### ⚠️ ERROR ROUTE
```
*                      → 404 Not Found Page
```

---

## 🎯 Quick Navigation Tips

### For Shoppers:
1. Start at `/` (Home)
2. Browse `/shop` or `/category/:slug`
3. View product at `/product/:id`
4. Check `/cart`
5. Complete `/checkout`
6. See `/order-success`

### For Registered Users:
1. `/login` to access account
2. View `/dashboard`
3. Check `/my-orders`
4. Manage `/wishlist`

### For Admins:
1. `/login` with admin credentials
2. Access `/admin` dashboard
3. Manage via `/admin/products`, `/admin/orders`, etc.

---

## 📊 Route Categories Breakdown

| Category | Count | Auth Required | Admin Required |
|----------|-------|---------------|----------------|
| Core Shopping | 6 | ❌ | ❌ |
| Categories | 6 | ❌ | ❌ |
| Information | 5 | ❌ | ❌ |
| Blog | 2 | ❌ | ❌ |
| Contact | 1 | ❌ | ❌ |
| User Account | 5 | ✅ | ❌ |
| Admin Panel | 6+ | ✅ | ✅ |
| Error Page | 1 | ❌ | ❌ |

**Total Routes: 30+**

---

## 🔑 Demo Credentials

### Admin Account
```
Email: admin@leafycorner.com
Password: admin123
Access: All routes including /admin/*
```

### Customer Account
```
Email: user@example.com
Password: user123
Access: All public + user routes
```

### Guest
```
No login needed
Access: All public routes + checkout
```

---

## 🎨 Route Features

### Dynamic Routes
- `/product/:id` - Dynamic product ID
- `/category/:slug` - Dynamic category slug
- `/blog/:slug` - Dynamic blog post slug

### Protected Routes
- Redirect to `/login` if not authenticated
- Show 403/redirect if admin route without admin role

### Error Handling
- All invalid routes → `/404`
- Missing products → Friendly error message
- Missing categories → Friendly error message

---

## 📱 Responsive on All Routes

All pages are **fully responsive** and work on:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1440px+)

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Visit any route
http://localhost:5173/
```

---

**Quick Test Checklist:**
- [ ] Navigate to home `/`
- [ ] Browse shop `/shop`
- [ ] View product `/product/1`
- [ ] Add to cart and checkout
- [ ] Login `/login`
- [ ] Check dashboard `/dashboard`
- [ ] Try admin panel `/admin` (with admin credentials)
- [ ] Browse blog `/blog`
- [ ] Check FAQ `/faq`
- [ ] Visit about `/about`

All routes are implemented and working! 🎉
