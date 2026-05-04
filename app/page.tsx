"use client";

import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-pink-50 p-8 font-sans dark:bg-zinc-950">
      <main className="flex flex-col items-center gap-8 text-center">
        <div className="relative h-64 w-64 overflow-hidden rounded-full border-8 border-white shadow-xl dark:border-zinc-800">
          <Image
            src="https://cataas.com/cat"
            alt="A cute cat"
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-pink-600 dark:text-pink-400">
            Meow! Welcome Home
          </h1>
          <p className="max-w-md text-lg text-zinc-600 dark:text-zinc-400">
            The cutest companion for your web development journey. 
            Everything is better with a cat!
          </p>
        </div>

        <div className="flex gap-4">
          <button 
            className="rounded-full bg-pink-500 px-8 py-3 font-semibold text-white transition-all hover:bg-pink-600 hover:scale-105 active:scale-95 shadow-lg"
            onClick={() => typeof window !== 'undefined' && window.location.reload()}
          >
            Show me another cat!
          </button>
        </div>
      </main>

      <footer className="mt-16 text-sm text-zinc-400">
        Created with ❤️ and lots of purrs.
      </footer>
    </div>
  );
}
