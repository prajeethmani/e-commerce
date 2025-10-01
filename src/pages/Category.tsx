import Navbar from '@/components/Navbar';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import categoriesData from '@/data/categories.json';
import productsData from '@/data/products.json';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const Category = () => {
  const { slug } = useParams();
  const category = categoriesData.find(c => c.slug === slug);
  
  if (!category) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
          <Link to="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  const categoryProducts = productsData.filter(p => 
    p.category.toLowerCase().includes(category.name.toLowerCase()) ||
    category.name.toLowerCase().includes(p.category.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Navbar />
      
      <div className="container mx-auto px-4 py-20">
        <Link to="/shop">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Shop
          </Button>
        </Link>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{category.name}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {category.description}
            </p>
          </div>

          {categoryProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground mb-4">No products found in this category.</p>
              <Link to="/shop">
                <Button>Browse All Products</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoryProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  category={product.category}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Category;
