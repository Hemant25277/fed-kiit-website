import { Search, Filter } from "lucide-react";

interface BlogSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function BlogSearch({ value, onChange }: BlogSearchProps) {
  return (
    <div className="relative w-full max-w-2xl mx-auto mb-12">
      <div className="relative flex items-center w-full h-14 rounded-full bg-white/5 border border-white/10 overflow-hidden focus-within:border-fed-orange transition-colors duration-300">
        <div className="pl-6 pr-3 flex items-center justify-center text-white/50">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search Blogs"
          className="flex-1 h-full bg-transparent border-none outline-none text-white placeholder:text-white/30 text-base px-2"
        />
        <button
          className="pr-6 pl-3 flex items-center justify-center text-fed-orange hover:text-white transition-colors duration-200"
          aria-label="Filter"
        >
          <Filter className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
