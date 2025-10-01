# Leafy Corner Shop - Complete Project Structure

A comprehensive e-commerce web application for selling plants, built with React, TypeScript, Vite, and Tailwind CSS.

## 🚀 Features

### Core E-commerce Features
- Product browsing and filtering by category
- Product detail pages with full descriptions
- Shopping cart with add/remove functionality
- Checkout process
- Order success confirmation

### User Account Management
- User registration and login
- Guest checkout option
- User dashboard
- Order history tracking
- Wishlist functionality

### Product Categories
1. Medicinal Plants
2. Mini Indoor Plants
3. Decorative Pots
4. Fertilizers & Pesticides
5. Positive Vibe Plants
6. Natural Care Products

### Informational Pages
- About Us
- Our Team
- Sustainability Commitment
- FAQ
- Shipping & Returns Policy

### Blog & Content
- Blog homepage with featured posts
- Individual blog post pages
- Categories and tags
- Author information
- Related articles

### Contact & Support
- Contact form
- Multiple contact methods (email, phone)
- Business hours and location

### Admin Panel (Dummy Data & State)
- **Dashboard**: Overview with stats (revenue, orders, products, users)
- **Product Management**: Add, edit, delete products
- **Category Management**: Manage product categories
- **Order Management**: View and update order status
- **User Management**: View users, manage access
- **Blog Management**: Create and manage blog posts
- **Settings**: Store configuration

## 📁 Project Structure

```
leafy-corner-shop/
├── src/
│   ├── components/
│   │   ├── admin/
│   │   │   └── AdminLayout.tsx
│   │   ├── ui/              # shadcn-ui components
│   │   ├── CategoryCard.tsx
│   │   ├── Hero.tsx
│   │   ├── LoginDialog.tsx
│   │   ├── Navbar.tsx
│   │   └── ProductCard.tsx
│   │
│   ├── contexts/
│   │   ├── AuthContext.tsx
│   │   ├── CartContext.tsx
│   │   └── WishlistContext.tsx
│   │
│   ├── data/              # JSON data files
│   │   ├── products.json
│   │   ├── categories.json
│   │   ├── orders.json
│   │   ├── users.json
│   │   ├── blogs.json
│   │   ├── team.json
│   │   └── faqs.json
│   │
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── AdminProducts.tsx
│   │   │   ├── AdminOrders.tsx
│   │   │   └── AdminUsers.tsx
│   │   │
│   │   ├── Index.tsx              # Home
│   │   ├── Shop.tsx               # Product listing
│   │   ├── ProductDetail.tsx
│   │   ├── Cart.tsx
│   │   ├── Checkout.tsx
│   │   ├── OrderSuccess.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx          # User dashboard
│   │   ├── MyOrders.tsx
│   │   ├── Wishlist.tsx
│   │   ├── Category.tsx
│   │   ├── About.tsx
│   │   ├── Team.tsx
│   │   ├── Sustainability.tsx
│   │   ├── FAQ.tsx
│   │   ├── ShippingReturns.tsx
│   │   ├── Blog.tsx
│   │   ├── BlogPost.tsx
│   │   ├── Contact.tsx
│   │   └── NotFound.tsx
│   │
│   ├── App.tsx
│   └── main.tsx
```

## 🛣️ Routes

### Public Routes
- `/` - Home page
- `/shop` - All products
- `/product/:id` - Product details
- `/category/:slug` - Category products
- `/cart` - Shopping cart
- `/checkout` - Checkout
- `/order-success` - Order confirmation
- `/blog` - Blog home
- `/blog/:slug` - Blog post
- `/about` - About us
- `/team` - Team members
- `/sustainability` - Sustainability page
- `/faq` - FAQ
- `/shipping-returns` - Shipping info
- `/contact` - Contact form

### Auth Routes (Protected)
- `/login` - Login page
- `/register` - Registration
- `/dashboard` - User dashboard
- `/my-orders` - Order history
- `/wishlist` - Saved items

### Admin Routes (Protected, Admin Only)
- `/admin` - Admin dashboard
- `/admin/products` - Product management
- `/admin/categories` - Category management
- `/admin/orders` - Order management
- `/admin/users` - User management
- `/admin/blogs` - Blog management
- `/admin/settings` - Settings

## 🔐 Authentication

### Demo Credentials

**Admin Account:**
- Email: `admin@leafycorner.com`
- Password: `admin123`

**Customer Account:**
- Email: `user@example.com`
- Password: `user123`

**Guest Checkout:**
- Available without registration

## 🎨 Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn-ui (Radix UI)
- **Icons**: Lucide React
- **Routing**: React Router v6
- **State Management**: React Context API
- **Data Fetching**: TanStack React Query
- **Forms**: React Hook Form + Zod
- **Package Manager**: Bun

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd leafy-corner-shop
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Start development server:
```bash
npm run dev
# or
bun dev
```

4. Open browser to `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
bun run build
```

## 📊 Admin Panel Features

### Dashboard
- Total revenue with growth indicators
- Total orders count
- Product inventory count
- User statistics
- Recent orders list
- Quick stats cards

### Product Management
- View all products in table format
- Search and filter products
- Add new products (dummy state)
- Edit existing products (dummy state)
- Delete products (dummy state)
- Product stock status

### Order Management
- View all orders
- Update order status (pending/shipped/delivered)
- View order details and items
- Customer information

### User Management
- View all registered users
- User role display (admin/customer)
- User statistics (orders, total spent)
- User status (active/blocked)
- Block/unblock users (dummy)

### Blog Management (To be implemented)
- Create blog posts
- Edit existing posts
- Delete posts
- Manage categories and tags

### Settings (To be implemented)
- Store name configuration
- Logo upload (visual only)
- General settings

## 🎯 Implementation Notes

- All data is stored in JSON files in `src/data/`
- CRUD operations use `useState` to simulate real database operations
- No backend required - fully functional with dummy data
- Admin panel is protected by authentication check
- Responsive design using Tailwind CSS
- Toast notifications for user feedback
- Form validation with React Hook Form

## 📝 Future Enhancements

- [ ] Connect to real backend API
- [ ] Implement payment gateway
- [ ] Add product reviews and ratings
- [ ] Email notifications
- [ ] Advanced search and filters
- [ ] Product recommendations
- [ ] Inventory management
- [ ] Sales analytics and charts
- [ ] Export orders to CSV
- [ ] Multi-language support

## 🤝 Contributing

This is a demo project for Leafy Corner Shop. For contributions, please follow standard Git workflow.

## 📄 License

This project is for demonstration purposes.

---

**Note**: This project uses dummy data and local state management. For production use, integrate with a proper backend API and database.
