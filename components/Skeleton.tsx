"use client";

function Block({ className }: { className?: string }) {
  return (
    <div className={`rounded-xl animate-pulse bg-zinc-200 dark:bg-white/6 ${className ?? ""}`} />
  );
}

export default function Skeleton() {
  return (
    <div className="rounded-2xl p-6 border border-zinc-200 dark:border-white/8 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md space-y-4">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <Block className="h-12 w-36" />
          <Block className="h-5 w-28" />
          <Block className="h-4 w-20" />
        </div>
        <Block className="h-20 w-20 rounded-full" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {[...Array(4)].map((_, i) => <Block key={i} className="h-14" />)}
      </div>
    </div>
  );
}
