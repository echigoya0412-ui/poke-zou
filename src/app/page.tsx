"use client";

import { useEffect, useState } from "react";
import { subscribeToInventory, deleteIngredient, type Ingredient } from "@/lib/firestore-actions";
import { Search, Bell, Menu, Play, Clock, Heart, ChefHat, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

import { useAuth } from "@/hooks/useAuth";
import { useNotifications } from "@/hooks/useNotifications";
import DashboardPremiumBanner from "@/components/premium/DashboardPremiumBanner";
import IngredientsShelf from "@/components/dashboard/IngredientsShelf";
// ... imports

export default function Home() {
  const { user, loading } = useAuth();
  const [items, setItems] = useState<Ingredient[]>([]);
  // const [isLoading, setIsLoading] = useState(true); // Redundant if not used for whole page loading, but kept for inventory
  const { unreadCount } = useNotifications();

  // Tabs for the top navigation
  const tabs = ["トップ", "ランキング", "お肉のおかず", "野菜のおかず", "今日のごはん"];
  const [activeTab, setActiveTab] = useState("トップ");

  useEffect(() => {
    if (!user) return;
    const unsubscribe = subscribeToInventory(user.uid, (data) => {
      setItems(data);
      // setIsLoading(false);
    });
    return () => unsubscribe();
  }, [user]);

  // Mock Data for Recommendations based on Tabs
  const allRecommendations = [
    { id: "spicy-chicken", title: "鶏むね肉の柔らか\nピリ辛チキン", img: "/images/chicken.png", category: "お肉のおかず" },
    { id: "hamburg", title: "ジューシー煮込み\nハンバーグ", img: "/images/hamburg.png", category: "お肉のおかず" },
    { id: "pork-cabbage", title: "豚バラとキャベツ\nリピート確定！", img: "/images/hero.png", category: "お肉のおかず" },
    // Add fake items for other categories to demonstrate filtering
    { id: "vegetable-soup", title: "たっぷり野菜の\nコンソメスープ", img: "/images/hero.png", category: "野菜のおかず" }, // Reusing hero img for demo
    { id: "salad", title: "新鮮野菜の\nシーザーサラダ", img: "/images/hero.png", category: "野菜のおかず" },
  ];

  const getFilteredRecommendations = () => {
    if (activeTab === "トップ" || activeTab === "ランキング" || activeTab === "今日のごはん") {
      return allRecommendations.slice(0, 3); // Default display
    }
    return allRecommendations.filter(r => r.category === activeTab);
  };

  const displayRecs = getFilteredRecommendations();

  return (
    <div className="min-h-screen pb-24 font-sans bg-white dark:bg-zinc-950">

      {/* Search Header */}
      <header className="sticky top-0 z-40 bg-white dark:bg-zinc-900 px-4 pt-4 pb-2 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <Link href="/search" className="flex-1 relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <div className="w-full bg-gray-100 dark:bg-zinc-800 text-sm py-2.5 pl-10 pr-4 rounded-full text-gray-400 font-medium group-hover:bg-gray-200 transition-colors">
              料理名・食材で検索
            </div>
          </Link>
          <Link href="/notifications" className="text-gray-500 hover:text-primary transition-colors relative block">
            <Bell size={24} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-zinc-900"></span>
            )}
          </Link>
        </div>

        {/* Top Tabs */}
        <div className="flex overflow-x-auto scrollbar-hide -mx-4 px-4 border-b border-gray-100 dark:border-zinc-800">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "whitespace-nowrap px-4 py-2 text-sm font-bold border-b-2 transition-colors",
                activeTab === tab
                  ? "text-primary border-primary"
                  : "text-gray-500 border-transparent hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <main className="animate-fade-in">

        {/* Only show Hero on Top tab */}
        {activeTab === "トップ" && (
          <Link href="/recipes/pork-cabbage">
            <div className="relative aspect-[4/3] w-full group cursor-pointer overflow-hidden">
              {/* Image Background */}
              <Image
                src="/images/hero.png"
                alt="豚バラとキャベツのガリバタ醤油炒め"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-10" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm">動画あり</span>
                  <span className="text-xs font-medium opacity-90">15分で完成！</span>
                </div>
                <h2 className="text-xl font-bold leading-tight mb-1 shadow-black/50 drop-shadow-md">
                  豚バラとキャベツの<br />ガリバタ醤油炒め
                </h2>
                <div className="flex items-center gap-3 text-xs opacity-90 mt-2">
                  <span className="flex items-center gap-1"><Clock size={12} /> 15分</span>
                  <span className="flex items-center gap-1"><Heart size={12} /> 3.2k</span>
                </div>
              </div>

              {/* Play Button Simulation */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center z-10 group-hover:scale-110 transition-transform">
                <Play fill="white" className="text-white ml-1" size={32} />
              </div>
            </div>
          </Link>
        )}

        {/* Sub Banner */}
        <DashboardPremiumBanner />

        {/* Horizontal Section: Recommendations (Filtered) */}
        <div className="py-6 border-b border-gray-100 dark:border-zinc-800">
          <div className="flex justify-between items-end px-4 mb-4">
            <h3 className="font-bold text-gray-900 dark:text-gray-100">
              {activeTab === "トップ" ? "今日のおすすめ" : activeTab}
            </h3>
            <Link href="/search" className="text-xs text-primary font-bold">もっと見る</Link>
          </div>

          {displayRecs.length > 0 ? (
            <div className="flex gap-4 overflow-x-auto px-4 pb-2 scrollbar-hide snap-x">
              {displayRecs.map((item) => (
                <Link href={item.id.startsWith("vegetable") ? "#" : `/recipes/${item.id}`} key={item.id} className="flex-none w-40 snap-start">
                  <div className="aspect-square bg-gray-100 dark:bg-zinc-800 rounded-lg mb-2 relative overflow-hidden group">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                  </div>
                  <p className="text-sm font-bold leading-snug line-clamp-2 mb-1 whitespace-pre-wrap">{item.title}</p>
                  <p className="text-[10px] text-gray-500">主菜 • 15分</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="px-4 text-center py-10 text-gray-400 text-sm">
              該当するレシピがありません
            </div>
          )}
        </div>

        {/* Ingredients from Fridge (Your Inventory) */}
        <IngredientsShelf items={items} />

      </main>
    </div>
  );
}
