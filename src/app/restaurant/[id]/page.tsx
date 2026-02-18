"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, MapPin, Info, Plus, Flame, Leaf, Wheat, Search, ChevronLeft } from "lucide-react";
import { getRestaurantById, getMenuItemsByRestaurantId, getMenuCategories } from "@/data/mock";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MenuItem, Restaurant } from "@/types";

function DietaryBadge({ type }: { type: string }) {
  const icons: Record<string, React.ReactNode> = {
    "vegetarian": <Leaf className="w-3 h-3" />,
    "vegan": <Leaf className="w-3 h-3" />,
    "gluten-free": <Wheat className="w-3 h-3" />,
    "spicy": <Flame className="w-3 h-3" />,
  };
  
  const colors: Record<string, string> = {
    "vegetarian": "bg-green-100 text-green-700",
    "vegan": "bg-green-100 text-green-700",
    "gluten-free": "bg-yellow-100 text-yellow-700",
    "spicy": "bg-red-100 text-red-700",
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${colors[type] || "bg-gray-100"}`}>
      {icons[type]}
      {type.charAt(0).toUpperCase() + type.slice(1)}
    </span>
  );
}

function MenuItemCard({ item, restaurant }: { item: MenuItem; restaurant: Restaurant }) {
  const { addItem, setRestaurant, restaurant: currentRestaurant } = useCartStore();

  const handleAddToCart = () => {
    if (currentRestaurant?.id !== restaurant.id) {
      setRestaurant(restaurant);
    }
    addItem({ ...item, quantity: 1 });
  };

  return (
    <div className="flex gap-4 p-4 bg-white border border-gray-100 rounded-xl hover:shadow-md transition-shadow">
      <div className="flex-1">
        <h4 className="font-semibold mb-1">{item.name}</h4>
        <p className="text-sm text-gray-500 mb-2 line-clamp-2">{item.description}</p>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold">{formatPrice(item.price)}</span>
          {item.popular && (
            <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-medium">
              Popular
            </span>
          )}
          {item.dietary?.map((d) => (
            <DietaryBadge key={d} type={d} />
          ))}
        </div>
      </div>
      <div className="relative w-24 h-24 shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover rounded-lg"
        />
        <button
          onClick={handleAddToCart}
          className="absolute -bottom-2 -right-2 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function RestaurantPage() {
  const params = useParams();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  const restaurant = useMemo(() => getRestaurantById(params.id as string), [params.id]);
  const menuItems = useMemo(() => getMenuItemsByRestaurantId(params.id as string), [params.id]);
  const categories = useMemo(() => getMenuCategories(params.id as string), [params.id]);

  const filteredItems = useMemo(() => {
    let filtered = menuItems;
    
    if (searchQuery) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (activeCategory) {
      filtered = filtered.filter((item) => item.category === activeCategory);
    }
    
    return filtered;
  }, [menuItems, searchQuery, activeCategory]);

  const groupedItems = useMemo(() => {
    const grouped: Record<string, MenuItem[]> = {};
    filteredItems.forEach((item) => {
      if (!grouped[item.category]) {
        grouped[item.category] = [];
      }
      grouped[item.category].push(item);
    });
    return grouped;
  }, [filteredItems]);

  if (!restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Restaurant not found</h1>
        <Link href="/restaurants" className="text-blue-600 hover:underline">
          Browse all restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Restaurant Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="relative h-48 md:h-64">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <Link
            href="/restaurants"
            className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">{restaurant.name}</h1>
                <p className="text-gray-500 mb-4">{restaurant.cuisine.join(" • ")}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-black" />
                    <span className="font-medium">{restaurant.rating}</span>
                    <span className="text-gray-500">({restaurant.reviewCount}+)</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{restaurant.distance}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Info className="w-4 h-4" />
                    <span>{formatPrice(restaurant.deliveryFee)} delivery</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                  Open
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 shrink-0">
            <div className="sticky top-24">
              {/* Search */}
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search menu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-black"
                />
              </div>
              
              {/* Categories */}
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveCategory(null)}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    !activeCategory ? "bg-black text-white" : "hover:bg-gray-100"
                  }`}
                >
                  All Items
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeCategory === category ? "bg-black text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Menu Items */}
          <main className="flex-1">
            {Object.entries(groupedItems).map(([category, items]) => (
              <section key={category} className="mb-10">
                <h2 className="text-xl font-bold mb-4">{category}</h2>
                <div className="space-y-4">
                  {items.map((item) => (
                    <MenuItemCard key={item.id} item={item} restaurant={restaurant} />
                  ))}
                </div>
              </section>
            ))}

            {filteredItems.length === 0 && (
              <div className="text-center py-16 bg-white rounded-2xl">
                <p className="text-gray-500">No items found</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory(null);
                  }}
                  className="mt-4"
                >
                  Clear filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
