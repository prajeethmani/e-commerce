import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import blogsData from '@/data/blogs.json';
import ordersData from '@/data/orders.json';
import productsData from '@/data/products.json';
import usersData from '@/data/users.json';
import { DollarSign, FileText, Package, ShoppingCart, TrendingUp, Users } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { isAdmin, isAuthenticated } = useAuth();

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/login" />;
  }

  const totalRevenue = ordersData.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = ordersData.length;
  const totalProducts = productsData.length;
  const totalUsers = usersData.filter(u => u.role === 'customer').length;

  const recentOrders = ordersData.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 text-white min-h-screen p-6">
          <div className="mb-8">
            <h1 className="text-2xl font-bold">Admin Panel</h1>
            <p className="text-sm text-gray-400">Leafy Corner Shop</p>
          </div>
          
          <nav className="space-y-2">
            <Link to="/admin" className="block px-4 py-2 rounded-lg bg-green-600">
              Dashboard
            </Link>
            <Link to="/admin/products" className="block px-4 py-2 rounded-lg hover:bg-gray-800">
              Products
            </Link>
            <Link to="/admin/categories" className="block px-4 py-2 rounded-lg hover:bg-gray-800">
              Categories
            </Link>
            <Link to="/admin/orders" className="block px-4 py-2 rounded-lg hover:bg-gray-800">
              Orders
            </Link>
            <Link to="/admin/users" className="block px-4 py-2 rounded-lg hover:bg-gray-800">
              Users
            </Link>
            <Link to="/admin/blogs" className="block px-4 py-2 rounded-lg hover:bg-gray-800">
              Blog Posts
            </Link>
            <Link to="/admin/settings" className="block px-4 py-2 rounded-lg hover:bg-gray-800">
              Settings
            </Link>
            <Link to="/" className="block px-4 py-2 rounded-lg hover:bg-gray-800 mt-8">
              ← Back to Store
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Revenue</p>
                      <p className="text-3xl font-bold text-green-600">
                        ${totalRevenue.toFixed(2)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1 flex items-center">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        +12.5% from last month
                      </p>
                    </div>
                    <div className="p-3 bg-green-100 rounded-lg">
                      <DollarSign className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Orders</p>
                      <p className="text-3xl font-bold">{totalOrders}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {ordersData.filter(o => o.status === 'pending').length} pending
                      </p>
                    </div>
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <ShoppingCart className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Products</p>
                      <p className="text-3xl font-bold">{totalProducts}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Across 6 categories
                      </p>
                    </div>
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <Package className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Users</p>
                      <p className="text-3xl font-bold">{totalUsers}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {usersData.filter(u => u.status === 'active').length} active
                      </p>
                    </div>
                    <div className="p-3 bg-orange-100 rounded-lg">
                      <Users className="h-6 w-6 text-orange-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Orders */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between py-3 border-b last:border-0">
                      <div className="flex-1">
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.customerName}</p>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex-1 text-right">
                        <p className="font-bold">${order.total.toFixed(2)}</p>
                      </div>
                      <div className="flex-1 text-right">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <Card>
                <CardContent className="p-6 text-center">
                  <FileText className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-2xl font-bold">{blogsData.length}</p>
                  <p className="text-sm text-muted-foreground">Blog Posts</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <Package className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-2xl font-bold">
                    {productsData.filter(p => p.inStock).length}
                  </p>
                  <p className="text-sm text-muted-foreground">In Stock Products</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-2xl font-bold">
                    ${(totalRevenue / totalOrders).toFixed(2)}
                  </p>
                  <p className="text-sm text-muted-foreground">Avg Order Value</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
