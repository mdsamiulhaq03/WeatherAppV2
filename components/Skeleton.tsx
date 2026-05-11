"use client";

function Block({ className }: { className?: string }) {
  return (
    <div className={`rounded-xl animate-pulse bg-zinc-200 dark:bg-white/6 ${className ?? ""}`} />
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl p-5 border border-zinc-200 dark:border-white/8 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md ${className ?? ""}`}>
      {children}
    </div>
  );
}

export default function Skeleton() {
  return (
    <div className="space-y-5">
      {/* Weather card */}
      <Card className="p-6 space-y-4">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <Block className="h-12 w-36" />
            <Block className="h-5 w-28" />
            <Block className="h-4 w-20" />
          </div>
          <Block className="h-20 w-20 rounded-full" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[...Array(4)].map((_, i) => <Block key={i} className="h-14" />)}
        </div>
        <div className="flex gap-5">
          <Block className="h-4 w-24" />
          <Block className="h-4 w-24" />
        </div>
      </Card>

      {/* Hourly strip */}
      <Card>
        <Block className="h-3 w-28 mb-4" />
        <div className="flex gap-3 overflow-hidden">
          {[...Array(7)].map((_, i) => <Block key={i} className="h-24 min-w-[64px] shrink-0" />)}
        </div>
      </Card>

      {/* 5-day forecast */}
      <Card>
        <Block className="h-3 w-24 mb-4" />
        <div className="flex flex-col gap-2">
          {[...Array(5)].map((_, i) => <Block key={i} className="h-11" />)}
        </div>
      </Card>

      {/* Air & Atmosphere */}
      <Card>
        <Block className="h-3 w-28 mb-4" />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[...Array(6)].map((_, i) => <Block key={i} className="h-20" />)}
        </div>
      </Card>

      {/* Map */}
      <Block className="h-72 rounded-2xl" />
    </div>
  );
}
