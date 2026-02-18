"use client";

import Link from "next/link";
import { Category } from "@/types";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/restaurants?category=${category.name.toLowerCase()}`}
      className="flex flex-col items-center gap-2 group"
    >
      <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-100 rounded-2xl flex items-center justify-center text-3xl md:text-4xl group-hover:bg-gray-200 transition-colors">
        {category.image}
      </div>
      <span className="text-sm font-medium text-gray-700 group-hover:text-black transition-colors">
        {category.name}
      </span>
    </Link>
  );
}
