"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Check, Clock, MapPin, Package, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { Order } from "@/types";

// Mock order data
const mockOrders: Order[] = [
  {
    id: "ORD-001",
    restaurant: {
      id: "1",
      name: "Burger Palace",
      image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=800&q=80",
      rating: 4.7,
      reviewCount: 2847,
      deliveryTime: "25-40 min",
      deliveryFee: 2.99,
      minOrder: 15,
      cuisine: ["Burgers", "American"],
      priceRange: 2,
      address: "123 Main St",
      distance: "0.8 mi",
      isOpen: true,
    },
    items: [
      {
        id: "b1",
        restaurantId: "1",
        name: "Classic Cheeseburger",
        description: "Angus beef patty, cheddar cheese, lettuce, tomato, pickles",
        price: 12.99,
        image: "",
        category: "Burgers",
        quantity: 2,
      },
      {
        id: "b5",
        restaurantId: "1",
        name: "Truffle Fries",
        description: "Hand-cut fries, truffle oil, parmesan",
        price: 7.99,
        image: "",
        category: "Sides",
        quantity: 1,
      },
    ],
    status: "out-for-delivery",
    total: 38.95,
    deliveryFee: 2.99,
    tax: 3.12,
    tip: 5.50,
    createdAt: "2025-02-18T12:30:00Z",
    estimatedDelivery: "2025-02-18T13:15:00Z",
    deliveryAddress: "123 Customer St, Apt 4B",
  },
  {
    id: "ORD-002",
    restaurant: {
      id: "3",
      name: "Tony's Pizzeria",
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&q=80",
      rating: 4.5,
      reviewCount: 3421,
      deliveryTime: "30-45 min",
      deliveryFee: 1.99,
      minOrder: 12,
      cuisine: ["Pizza", "Italian"],
      priceRange: 2,
      address: "789 Pine St",
      distance: "0.5 mi",
      isOpen: true,
    },
    items: [
      {
        id: "p2",
        restaurantId: "3",
        name: "Pepperoni Pizza",
        description: "Tomato sauce, mozzarella, spicy pepperoni",
        price: 18.99,
        image: "",
        category: "Pizza",
        quantity: 1,
      },
    ],
    status: "delivered",
    total: 25.45,
    deliveryFee: 1.99,
    tax: 1.68,
    tip: 3.00,
    createdAt: "2025-02-15T19:00:00Z",
    estimatedDelivery: "2025-02-15T19:35:00Z",
    deliveryAddress: "123 Customer St, Apt 4B",
  },
];

const statusSteps = [
  { key: "pending", label: "Order Received", icon: Package },
  { key: "confirmed", label: "Confirmed", icon: Check },
  { key: "preparing", label: "Preparing", icon: Clock },
  { key: "ready", label: "Ready", icon: Package },
  { key: "out-for-delivery", label: "On the Way", icon: Truck },
  { key: "delivered", label: "Delivered", icon: Check },
];

function OrderStatusTracker({ status }: { status: Order["status"] }) {
  const currentStepIndex = statusSteps.findIndex((s) => s.key === status);
  
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      {statusSteps.map((step, index) => {
        const Icon = step.icon;
        const isCompleted = index <= currentStepIndex;
        const isCurrent = index === currentStepIndex;
        
        return (
          <div key={step.key} className="flex items-center shrink-0">
            <div
              className={`flex flex-col items-center gap-1 ${
                isCompleted ? "text-black" : "text-gray-300"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isCurrent
                    ? "bg-black text-white"
                    : isCompleted
                    ? "bg-gray-200 text-black"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium whitespace-nowrap">{step.label}</span>
            </div>
            {index < statusSteps.length - 1 && (
              <div
                className={`w-8 h-0.5 mx-2 ${
                  index < currentStepIndex ? "bg-black" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function OrdersContent() {
  const searchParams = useSearchParams();
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<"active" | "history">("active");

  useEffect(() => {
    if (searchParams.get("success")) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }
  }, [searchParams]);

  const activeOrders = mockOrders.filter(
    (o) => o.status !== "delivered"
  );
  const pastOrders = mockOrders.filter(
    (o) => o.status === "delivered"
  );

  const displayedOrders = activeTab === "active" ? activeOrders : pastOrders;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-6">Your Orders</h1>

      {/* Success Message */}
      {showSuccess && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <Check className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="font-medium text-green-800">Order placed successfully!</p>
            <p className="text-sm text-green-600">You can track your order below.</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab("active")}
          className={`pb-4 font-medium transition-colors ${
            activeTab === "active"
              ? "text-black border-b-2 border-black"
              : "text-gray-500 hover:text-black"
          }`}
        >
          Active ({activeOrders.length})
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`pb-4 font-medium transition-colors ${
            activeTab === "history"
              ? "text-black border-b-2 border-black"
              : "text-gray-500 hover:text-black"
          }`}
        >
          Order History ({pastOrders.length})
        </button>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {displayedOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white border border-gray-100 rounded-2xl overflow-hidden"
          >
            {/* Order Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden">
                    <Image
                      src={order.restaurant.image}
                      alt={order.restaurant.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{order.restaurant.name}</h3>
                    <p className="text-sm text-gray-500">
                      Order #{order.id} • {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      {order.deliveryAddress}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{formatPrice(order.total)}</p>
                  <p className="text-sm text-gray-500">{order.items.length} items</p>
                </div>
              </div>
            </div>

            {/* Status Tracker */}
            <div className="p-6 border-b border-gray-100">
              <OrderStatusTracker status={order.status} />
            </div>

            {/* Order Details */}
            <div className="p-6">
              <div className="space-y-2 mb-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.quantity}x {item.name}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                {order.status === "delivered" ? (
                  <>
                    <Button variant="outline" className="flex-1">
                      Reorder
                    </Button>
                    <Button variant="outline" className="flex-1">
                      Rate Order
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" className="flex-1">
                      Track Order
                    </Button>
                    <Button variant="outline" className="flex-1 text-red-600 border-red-200 hover:bg-red-50">
                      Cancel
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {displayedOrders.length === 0 && (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-10 h-10 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold mb-2">
            {activeTab === "active" ? "No active orders" : "No order history"}
          </h2>
          <p className="text-gray-500 mb-6">
            {activeTab === "active"
              ? "You don't have any active orders right now."
              : "You haven't placed any orders yet."}
          </p>
          <Link href="/restaurants">
            <Button>Browse Restaurants</Button>
          </Link>
        </div>
      )}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
          <div className="h-12 bg-gray-200 rounded mb-6"></div>
          <div className="h-64 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    }>
      <OrdersContent />
    </Suspense>
  );
}
