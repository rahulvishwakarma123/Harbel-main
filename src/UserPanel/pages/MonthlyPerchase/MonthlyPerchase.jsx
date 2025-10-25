import { useState } from "react";
import { Search, Filter, ShoppingCart, Plus } from "lucide-react";

const MonthlyPerchase = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [quantities, setQuantities] = useState({});
  const [cartItems, setCartItems] = useState([]);

  const products = [
    {
      id: "10026",
      name: "LAND SOFT",
      brand: "B-LIFE",
      price: 2250,
      categories: ["HEALTH CARE", "LIVER SPECIAL"],
      image: "/api/placeholder/64/64"
    },
    {
      id: "10025",
      name: "CALCANO LIFE",
      brand: "B-LIFE",
      price: 2273,
      categories: ["JOURTECARE", "JOKIES SPECIAL"],
      image: "/api/placeholder/64/64"
    },
    {
      id: "10036",
      name: "MODOS LIFE",
      brand: "B-LIFE",
      price: 7700,
      categories: ["MENU CARE", "HIDES SEX HEALTH"],
      image: "/api/placeholder/64/64"
    },
    {
      id: "10024",
      name: "MELRID PUDDING",
      brand: "B-LIFE",
      price: 21350,
      categories: ["HEALTH CARE", "FOOD SUPPLEMENT"],
      image: "/api/placeholder/64/64"
    },
    {
      id: "10032",
      name: "LEUCCO LIFE SYP",
      brand: "B-LIFE",
      price: 2250.01,
      categories: ["WONDICARE", "WONDER HEALTH"],
      image: "/api/placeholder/64/64"
    },
    {
      id: "10030",
      name: "HALTLY VITAMIN SYRUP",
      brand: "B-LIFE",
      price: 1125,
      categories: ["HEALTH CARE", "FOOD SUPPLEMENT"],
      image: "/api/placeholder/64/64"
    }
  ];

  // Get all unique categories for filter
  const allCategories = ["all", ...new Set(products.flatMap(product => product.categories))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.categories.some(cat => cat.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === "all" || 
      product.categories.some(cat => cat === selectedCategory);
    
    return matchesSearch && matchesCategory;
  });

  const handleDecrease = (productId) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max((prev[productId] || 1) - 1, 1)
    }));
  };

  const handleIncrease = (productId) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: (prev[productId] || 1) + 1
    }));
  };

  const handleAddToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prev, { ...product, quantity }];
      }
    });
    
    // Reset quantity after adding to cart
    setQuantities(prev => ({
      ...prev,
      [product.id]: 1
    }));
  };

  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-full mx-auto">
        {/* Header Card */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            {/* Search and Filter */}
            <div className="flex-1 flex flex-col sm:flex-row gap-4 w-full">
              {/* Search Input */}
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400"/>    
                </div>
                <input
                  type="text"
                  placeholder="Type anything to Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                />
              </div>
              
              {/* Category Filter */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Filter className="h-4 w-4 text-gray-400" />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-10 pr-8 py-3 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm appearance-none"
                >
                  {allCategories.map(category => (
                    <option key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Cart Button */}
            <div className="relative">
              <button className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                <ShoppingCart className="h-5 w-5" />
                <span>Cart</span>
                {totalCartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                    {totalCartItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4 flex justify-between items-center">
          <p className="text-gray-600">
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          </p>
          {totalCartItems > 0 && (
            <p className="text-sm text-gray-600">
              {totalCartItems} item{totalCartItems !== 1 ? 's' : ''} in cart
            </p>
          )}
        </div>

        {/* Products List with Images, Quantity Controls, and Add to Cart */}
        <div className="space-y-4">
          {filteredProducts.map((product, index) => (
            <div key={`${product.id}-${index}`} className="bg-white border border-gray-300 rounded-md p-4">
              <div className="flex items-start gap-4">
                {/* Product Image */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gray-200 rounded flex items-center justify-center overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Product Details */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-sm font-normal text-black">
                        {product.id}- {product.name} - <span className="font-semibold">{product.brand}</span>
                      </h3>
                      <p className="text-base font-semibold mt-1 text-black">Price ${product.price}</p>
                      <div className="mt-1">
                        <p className="text-xs font-medium text-gray-800 uppercase">
                          {product.categories.join(" | ")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Controls and Add to Cart */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button 
                        className="w-6 h-6 flex items-center justify-center border border-gray-400 rounded bg-white hover:bg-gray-50 text-sm font-semibold"
                        onClick={() => handleDecrease(product.id)}
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">
                        {quantities[product.id] || 1}
                      </span>
                      <button 
                        className="w-6 h-6 flex items-center justify-center border border-gray-400 rounded bg-white hover:bg-gray-50 text-sm font-semibold"
                        onClick={() => handleIncrease(product.id)}
                      >
                        +
                      </button>
                    </div>
                    
                    {/* Add to Cart Button */}
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                    >
                      <Plus className="h-4 w-4" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your search terms or filters</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MonthlyPerchase;