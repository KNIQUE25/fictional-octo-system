import React, { useState, useMemo } from 'react';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider } from './components/ThemeProvider';
import { AuthProvider, useAuth } from './components/AuthContext';
import { SalesProvider, useSales } from './components/SalesContext';
import { Header } from './components/Header';
import { ProductCard, Product } from './components/ProductCard';
import { ShoppingCart, CartItem } from './components/ShoppingCart';
import { CategoryFilter } from './components/CategoryFilter';
import { AuthModal } from './components/AuthModal';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';

// Mock product data
const initialProducts: Product[] = [
  // Women's Clothing
  {
    id: '1',
    name: 'Elegant Summer Dress',
    price: 3500,
    originalPrice: 4500,
    image: 'https://images.unsplash.com/photo-1708363390932-15e8a29c0f56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGZhc2hpb24lMjBjbG90aGVzfGVufDF8fHx8MTc1NjE5MTE5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'dresses',
    gender: 'women',
    rating: 4.5,
    reviews: 128,
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Professional Blazer',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1708363390932-15e8a29c0f56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGZhc2hpb24lMjBjbG90aGVzfGVufDF8fHx8MTc1NjE5MTE5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'outerwear',
    gender: 'women',
    rating: 4.3,
    reviews: 89,
    inStock: true
  },

  // Men's Clothing
  {
    id: '3',
    name: 'Classic Polo Shirt',
    price: 2800,
    originalPrice: 3200,
    image: 'https://images.unsplash.com/flagged/photo-1552708068-ddef64d75aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBmYXNoaW9uJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTYxOTExOTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'shirts',
    gender: 'men',
    rating: 4.6,
    reviews: 156,
    inStock: true,
    featured: true
  },
  {
    id: '4',
    name: 'Casual Denim Jacket',
    price: 4500,
    image: 'https://images.unsplash.com/flagged/photo-1552708068-ddef64d75aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBmYXNoaW9uJTIwY2xvdGhlc3xlbnwxfHx8fDE3NTYxOTExOTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'outerwear',
    gender: 'men',
    rating: 4.4,
    reviews: 92,
    inStock: true
  },

  // Women's Shoes
  {
    id: '5',
    name: 'Designer High Heels',
    price: 6800,
    originalPrice: 8500,
    image: 'https://images.unsplash.com/photo-1685954034455-7197c1f58b08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHNob2VzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTYyNDA2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'shoes',
    gender: 'women',
    rating: 4.7,
    reviews: 203,
    inStock: true,
    featured: true
  },
  {
    id: '6',
    name: 'Comfortable Flats',
    price: 3200,
    image: 'https://images.unsplash.com/photo-1685954034455-7197c1f58b08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMHNob2VzJTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTYyNDA2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'shoes',
    gender: 'women',
    rating: 4.2,
    reviews: 67,
    inStock: false
  },

  // Men's Shoes
  {
    id: '7',
    name: 'Premium Sneakers',
    price: 7500,
    originalPrice: 9000,
    image: 'https://images.unsplash.com/photo-1624006389438-c03488175975?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBzaG9lcyUyMHNuZWFrZXJzfGVufDF8fHx8MTc1NjE5OTU5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'shoes',
    gender: 'men',
    rating: 4.8,
    reviews: 312,
    inStock: true,
    featured: true
  },
  {
    id: '8',
    name: 'Formal Leather Shoes',
    price: 5500,
    image: 'https://images.unsplash.com/photo-1624006389438-c03488175975?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBzaG9lcyUyMHNuZWFrZXJzfGVufDF8fHx8MTc1NjE5OTU5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'shoes',
    gender: 'men',
    rating: 4.5,
    reviews: 145,
    inStock: true
  },

  // Accessories
  {
    id: '9',
    name: 'Gold Statement Necklace',
    price: 4200,
    originalPrice: 5500,
    image: 'https://images.unsplash.com/photo-1569388330292-79cc1ec67270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc1NjEzNTgyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'women',
    rating: 4.6,
    reviews: 89,
    inStock: true
  },
  {
    id: '10',
    name: 'Luxury Watch',
    price: 12500,
    image: 'https://images.unsplash.com/photo-1569388330292-79cc1ec67270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc1NjEzNTgyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'unisex',
    rating: 4.9,
    reviews: 234,
    inStock: true,
    featured: true
  },
  {
    id: '11',
    name: 'Designer Handbag',
    price: 8900,
    originalPrice: 11200,
    image: 'https://images.unsplash.com/photo-1569388330292-79cc1ec67270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc1NjEzNTgyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'women',
    rating: 4.4,
    reviews: 167,
    inStock: true
  },
  {
    id: '12',
    name: 'Leather Belt',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1569388330292-79cc1ec67270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBqZXdlbHJ5fGVufDF8fHx8MTc1NjEzNTgyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'unisex',
    rating: 4.3,
    reviews: 78,
    inStock: true
  },

  // Additional Watches
  {
    id: '13',
    name: 'Classic Swiss Watch',
    price: 15800,
    originalPrice: 18500,
    image: 'https://images.unsplash.com/photo-1730757679771-b53e798846cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzU3MjY5NTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'unisex',
    rating: 4.8,
    reviews: 189,
    inStock: true,
    featured: true
  },
  {
    id: '14',
    name: 'Silver Sport Watch',
    price: 8900,
    originalPrice: 10200,
    image: 'https://images.unsplash.com/photo-1713618454890-46e027ee558c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjB3YXRjaCUyMG1lbnxlbnwxfHx8fDE3NTcyNjk1MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'men',
    rating: 4.6,
    reviews: 134,
    inStock: true
  },
  {
    id: '15',
    name: 'Smart Fitness Watch',
    price: 9500,
    originalPrice: 12000,
    image: 'https://images.unsplash.com/photo-1739287700815-7eef4abaab4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHdhdGNoJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTcyMzIyMjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'unisex',
    rating: 4.7,
    reviews: 267,
    inStock: true,
    featured: true
  },
  {
    id: '16',
    name: 'Vintage Gold Watch',
    price: 22500,
    image: 'https://images.unsplash.com/photo-1730757679771-b53e798846cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzU3MjY5NTE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'unisex',
    rating: 4.9,
    reviews: 89,
    inStock: true
  },

  // Bracelets
  {
    id: '17',
    name: 'Gold Chain Bracelet',
    price: 5600,
    originalPrice: 7200,
    image: 'https://images.unsplash.com/photo-1655707063513-a08dad26440e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBqZXdlbHJ5fGVufDF8fHx8MTc1NzE4MTc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'women',
    rating: 4.5,
    reviews: 112,
    inStock: true,
    featured: true
  },
  {
    id: '18',
    name: 'Diamond Tennis Bracelet',
    price: 18900,
    originalPrice: 23500,
    image: 'https://images.unsplash.com/photo-1665703156495-d0be1572257c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwYnJhY2VsZXQlMjB3b21lbnxlbnwxfHx8fDE3NTcyNjk1MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'women',
    rating: 4.8,
    reviews: 156,
    inStock: true
  },
  {
    id: '19',
    name: 'Leather Bracelet Set',
    price: 2800,
    originalPrice: 3500,
    image: 'https://images.unsplash.com/photo-1495477413750-0451622f485f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYnJhY2VsZXQlMjBtZW58ZW58MXx8fHwxNzU3MjY5NTMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'men',
    rating: 4.4,
    reviews: 98,
    inStock: true
  },
  {
    id: '20',
    name: 'Sterling Silver Bracelet',
    price: 4200,
    image: 'https://images.unsplash.com/photo-1655707063513-a08dad26440e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBqZXdlbHJ5fGVufDF8fHx8MTc1NzE4MTc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'unisex',
    rating: 4.6,
    reviews: 143,
    inStock: true
  },
  {
    id: '21',
    name: 'Charm Bracelet Collection',
    price: 6800,
    originalPrice: 8500,
    image: 'https://images.unsplash.com/photo-1665703156495-d0be1572257c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwYnJhY2VsZXQlMjB3b21lbnxlbnwxfHx8fDE3NTcyNjk1MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'accessories',
    gender: 'women',
    rating: 4.7,
    reviews: 178,
    inStock: true,
    featured: true
  }
];

function AppContent() {
  const { user } = useAuth();
  const { addSaleTransaction } = useSales();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedGender, setSelectedGender] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'store' | 'admin'>('store');

  // Get unique categories
  const categories = Array.from(new Set(products.map(p => p.category)));

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      const matchesGender = !selectedGender || product.gender === selectedGender;
      
      return matchesSearch && matchesCategory && matchesGender;
    });
  }, [searchQuery, selectedCategory, selectedGender, products]);

  // Cart functions
  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const toggleFavorite = (productId: string) => {
    setFavorites(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // Admin functions
  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleAddProduct = (newProduct: Omit<Product, 'id'>) => {
    const product: Product = {
      ...newProduct,
      id: Date.now().toString()
    };
    setProducts(prev => [...prev, product]);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const cartItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemsCount={cartItemsCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCartClick={() => setIsCartOpen(true)}
        onAuthClick={() => setIsAuthModalOpen(true)}
        onAdminClick={user?.role === 'admin' ? () => setCurrentView(currentView === 'admin' ? 'store' : 'admin') : undefined}
      />

      <AnimatePresence mode="wait">
        {currentView === 'admin' && user?.role === 'admin' ? (
          <motion.div
            key="admin"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <AdminDashboard
              products={products}
              onUpdateProduct={handleUpdateProduct}
              onAddProduct={handleAddProduct}
              onDeleteProduct={handleDeleteProduct}
            />
          </motion.div>
        ) : (
          <motion.main
            key="store"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="container mx-auto px-4 py-8"
          >
            {/* Hero Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center py-12 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-xl mb-8"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Style that Speaks
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover the latest trends in fashion with our curated collection of clothing, shoes, and accessories for men and women.
              </p>
              {user && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.3 }}
                  className="mt-4"
                >
                  <p className="text-sm text-muted-foreground">
                    Welcome back, <span className="font-medium text-primary">{user.name}</span>!
                  </p>
                </motion.div>
              )}
            </motion.div>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Filters Sidebar */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:w-1/4"
              >
                <CategoryFilter
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  selectedGender={selectedGender}
                  onGenderChange={setSelectedGender}
                />
              </motion.div>

              {/* Products Grid */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="lg:w-3/4"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-semibold">
                    {filteredProducts.length} Products Found
                  </h2>
                </div>

                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                >
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={addToCart}
                      onToggleFavorite={toggleFavorite}
                      isFavorite={favorites.includes(product.id)}
                    />
                  ))}
                </motion.div>

                {filteredProducts.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                  >
                    <p className="text-muted-foreground">No products found matching your criteria.</p>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer - only show in store view */}
      {currentView === 'store' && <Footer />}

      {/* Shopping Cart */}
      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onPurchaseComplete={(purchasedItems) => {
          // Record sales transactions
          purchasedItems.forEach(item => {
            addSaleTransaction({
              orderId: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              productId: item.id,
              productName: item.name,
              quantity: item.quantity,
              unitPrice: item.price,
              totalAmount: item.price * item.quantity,
              costPrice: Math.round(item.price * 0.6), // Assume 60% cost ratio
              customerName: user?.name || 'Guest Customer',
              customerEmail: user?.email || 'guest@example.com',
              paymentMethod: 'STK_PUSH',
              status: 'completed'
            });
          });
          
          // Clear cart
          setCartItems([]);
        }}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <Toaster position="top-right" />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SalesProvider>
          <AppContent />
        </SalesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;