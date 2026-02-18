"use client";

import Link from "next/link";
import Image from "next/image";
import { Star, Clock, MapPin } from "lucide-react";
import { Restaurant } from "@/types";
import { formatPrice } from "@/lib/utils";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurant/${restaurant.id}`} className="group block">
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {restaurant.promoted && (
          <div className="absolute top-3 left-3 bg-black text-white text-xs font-semibold px-2 py-1 rounded">
            Promoted
          </div>
        )}
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded text-sm font-medium">
          {restaurant.deliveryTime}
        </div>
      </div>
      
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg leading-tight group-hover:text-gray-600 transition-colors">
            {restaurant.name}
          </h3>
          <div className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-lg shrink-0">
            <Star className="w-3.5 h-3.5 fill-black" />
            <span className="text-sm font-medium">{restaurant.rating}</span>
          </div>
        </div>
        
        <p className="text-gray-500 text-sm">
          {restaurant.cuisine.slice(0, 3).join(" • ")}
        </p>
        
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {restaurant.distance}
          </span>
          <span>•</span>
          <span>{formatPrice(restaurant.deliveryFee)} delivery</span>
          <span>•</span>
          <span>{"$".repeat(restaurant.priceRange)}</span>
        </div>
      </div>
    </Link>
  );
}
