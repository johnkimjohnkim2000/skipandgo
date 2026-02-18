"use client";

import { RestaurantCard } from "./RestaurantCard";
import { Restaurant } from "@/types";

interface FeaturedSectionProps {
  title: string;
  restaurants: Restaurant[];
}

export function FeaturedSection({ title, restaurants }: FeaturedSectionProps) {
  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{title}</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </section>
  );
}
