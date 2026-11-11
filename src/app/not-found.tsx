import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="min-h-[calc(100vh-12rem)] bg-neutral-50 dark:bg-neutral-950 flex flex-col items-center justify-center px-6 pt-16 text-center"
      >
        <div className="max-w-md">
          <p className="text-cyan-700 dark:text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-4">
            404
          </p>
          <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
            Page Not Found
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-cyan-600 dark:bg-cyan-500 text-white dark:text-neutral-950 font-medium px-6 py-3 rounded-lg hover:bg-cyan-700 dark:hover:bg-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
          >
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
