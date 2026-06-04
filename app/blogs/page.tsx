"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import BlogSearch from "@/components/BlogSearch";
import BlogCard from "@/components/BlogCard";
import { blogs } from "@/lib/blogData";

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    blog.subtitle?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // For the UI matching the screenshot: 
  // We'll treat the first item as "Recently Added" and the rest as "Trending" or grid items.
  const recentlyAdded = filteredBlogs.length > 0 ? filteredBlogs[0] : null;
  const trendingBlogs = filteredBlogs.length > 1 ? filteredBlogs.slice(1) : [];

  return (
    <div className="min-h-screen bg-[#050816] text-white selection:bg-fed-orange/30">
      <Navbar />

      <main className="pt-48 pb-24 px-6 max-w-7xl mx-auto">
        {/* Header / Search */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <BlogSearch value={searchQuery} onChange={setSearchQuery} />
        </motion.div>

        {filteredBlogs.length === 0 ? (
          <div className="text-center py-20 text-white/50">
            No blogs found for &quot;{searchQuery}&quot;
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
            
            {/* Recently Added Section (Large Card) */}
            {recentlyAdded && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-7 flex flex-col"
              >
                <h2 className="text-fed-orange font-bold text-sm tracking-widest uppercase mb-4">
                  Recently Added
                </h2>
                <div className="flex-1">
                  <BlogCard blog={recentlyAdded} variant="large" />
                </div>
              </motion.div>
            )}

            {/* Trending Blogs Section */}
            {trendingBlogs.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-5 flex flex-col"
              >
                <h2 className="text-fed-orange font-bold text-sm tracking-widest uppercase mb-4">
                  Trending Blogs
                </h2>
                <div className="flex flex-col gap-6 flex-1">
                  {trendingBlogs.map((blog) => (
                    <BlogCard key={blog.id} blog={blog} variant="compact" />
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
