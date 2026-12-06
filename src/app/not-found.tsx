import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-midnight-950 px-6 text-center">
      <div>
        <p className="kicker">404</p>
        <h1 className="mt-4 font-serif text-4xl text-cream sm:text-5xl">This corner of the universe is empty.</h1>
        <p className="mt-3 text-cream/70">The page you&apos;re looking for isn&apos;t here.</p>
        <Link href="/" className="btn-primary mt-8">
          Back to your birthday
        </Link>
      </div>
    </main>
  );
}
