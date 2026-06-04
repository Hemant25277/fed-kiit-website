import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Blog } from "@/lib/blogData";

interface BlogCardProps {
  blog: Blog;
  variant?: "large" | "compact";
}

export default function BlogCard({ blog, variant = "compact" }: BlogCardProps) {
  const isLarge = variant === "large";

  return (
    <Link href={`/blogs/${blog.slug}`} className="block w-full h-full group">
      <motion.div
        whileHover={{ y: -5, scale: 1.01 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={`relative w-full h-full rounded-2xl overflow-hidden flex flex-col ${
          isLarge ? "md:min-h-[400px]" : "min-h-[250px]"
        }`}
        style={{
          background: blog.imageUrl ? "#050816" : "linear-gradient(135deg, #FF7B3B 0%, #E85514 100%)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        {/* Actual Image */}
        {blog.imageUrl && (
          <>
            <Image
              src={blog.imageUrl}
              alt={blog.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-110"
            />
            {/* Dark gradient overlay for text readability */}
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#050816] via-[#050816]/80 to-transparent pointer-events-none" />
          </>
        )}
        
        {/* Decorative Graphic Element (Fallback if no image) */}
        {!blog.imageUrl && (
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white rounded-full blur-3xl mix-blend-overlay"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-black rounded-full blur-3xl mix-blend-overlay"></div>
          </div>
        )}

        {/* Content Container */}
        <div className={`relative z-10 flex flex-col h-full p-6 ${isLarge ? "md:p-10" : ""}`}>
          
          {/* Header row: Logo / Brand */}
          <div className="flex justify-end mb-auto">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[#E85514] font-bold text-[10px]">
                F
              </div>
              <span className="text-white text-xs font-bold tracking-wider">FED BLOGS</span>
            </div>
          </div>

          {/* Main Title Area */}
          <div className={`mt-auto pt-8 ${isLarge ? "md:w-1/2 md:ml-auto md:text-right" : ""}`}>
            <h3
              className={`font-bold text-white ${
                isLarge ? "text-3xl md:text-4xl mb-3" : "text-xl md:text-2xl mb-2"
              }`}
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {blog.title}
            </h3>
            {blog.subtitle && (
              <p className={`text-white/90 ${isLarge ? "text-lg md:text-xl" : "text-sm"}`}>
                {blog.subtitle}
              </p>
            )}
          </div>

          {/* Footer Area */}
          <div className="flex items-end justify-between mt-6 pt-4 border-t border-white/20">
            {isLarge ? (
              <>
                <p className="text-white/80 font-medium text-sm">
                  {blog.title}: {blog.subtitle}
                </p>
                <p className="text-white/90 text-sm font-semibold">{blog.date}</p>
              </>
            ) : (
              <>
                <p className="text-white/80 text-xs max-w-[70%] line-clamp-1">
                  By {blog.authors.join(", ")}
                </p>
                <p className="text-white/90 text-xs font-semibold shrink-0">{blog.date}</p>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
