"use client";
import { useState } from "react";

interface SearchBarProps {
  onSearch: (city: string) => void;
  onLocate?: () => void;
  loading: boolean;
}

export default function SearchBar({ onSearch, onLocate, loading }: SearchBarProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onSearch(trimmed);
  };

  return (
    <div className="flex items-center gap-2 w-full max-w-2xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="flex items-center border pl-4 gap-2 bg-white dark:bg-zinc-900 border-zinc-300 dark:border-white/10 h-[46px] rounded-full overflow-hidden flex-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 30 30" className="shrink-0 fill-zinc-400 dark:fill-zinc-500">
          <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8"/>
        </svg>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search city..."
          className="w-full h-full outline-none text-sm bg-transparent text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 w-28 h-9 rounded-full text-sm font-medium text-white mr-[5px] shrink-0 transition-colors flex items-center justify-center gap-1.5"
        >
          {loading ? (
            <>
              <svg className="animate-spin" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Loading
            </>
          ) : "Search"}
        </button>
      </form>

      <button
        type="button"
        onClick={onLocate}
        disabled={loading}
        title="Use my location"
        className="shrink-0 w-[46px] h-[46px] rounded-full bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-white/10 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 dark:hover:text-indigo-400 hover:border-indigo-400 dark:hover:border-indigo-500 disabled:opacity-50 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
          <circle cx="12" cy="12" r="8" opacity="0.3"/>
        </svg>
      </button>
    </div>
  );
}
