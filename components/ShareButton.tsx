"use client";
import { Share2 } from "lucide-react";
import { toast } from "sonner";

export default function ShareButton() {
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied to clipboard!");
      }}
      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group"
    >
      <Share2 size={16} className="text-white/70 group-hover:text-fed-orange transition-colors" />
      <span className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">Share</span>
    </button>
  );
}
