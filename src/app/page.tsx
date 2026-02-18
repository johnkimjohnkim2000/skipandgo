import { CategoryCard } from "@/components/CategoryCard";
import { FeaturedSection } from "@/components/FeaturedSection";
import { categories, restaurants } from "@/data/mock";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const featuredRestaurants = restaurants.slice(0, 4);
  const popularRestaurants = restaurants.slice(4, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="py-12 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Hungry? <span className="text-gray-400">We&apos;ve got you covered.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Order from your favorite local restaurants. Fast delivery, great prices, no hassle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/restaurants"
              className="inline-flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors"
            >
              Order Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-t border-gray-100">
        <h2 className="text-xl font-bold mb-6">Browse by Category</h2>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Featured Restaurants */}
      <FeaturedSection title="Featured Restaurants" restaurants={featuredRestaurants} />

      {/* Popular Near You */}
      <FeaturedSection title="Popular Near You" restaurants={popularRestaurants} />

      {/* CTA Section */}
      <section className="py-16 my-8 bg-gray-50 rounded-3xl">
        <div className="max-w-2xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">Own a restaurant?</h2>
          <p className="text-gray-600 mb-8">
            Partner with SkipAndGo and reach more customers. Grow your business with our delivery platform.
          </p>
          <button className="bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors">
            Become a Partner
          </button>
        </div>
      </section>
    </div>
  );
}
