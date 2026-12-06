"use client";

export default function RouteError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-midnight-950 px-6 text-center">
      <div>
        <p className="font-hand text-4xl text-champagne">Oh no — a little star fell out of place.</p>
        <p className="mt-3 text-cream/70">Something went wrong while loading. It isn&apos;t you.</p>
        <button type="button" onClick={reset} className="btn-primary mt-8">
          Try again
        </button>
      </div>
    </main>
  );
}
