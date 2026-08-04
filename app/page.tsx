// src/app/page.tsx
import Hero from "@/components/hero";
import Header from "@/components/header";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950 p-4 md:p-8">
      <div className="max-w-5xl mx-auto rounded-xl overflow-hidden border shadow-lg bg-background">
        <Hero />
        <Header />
      </div>
    </main>
  );
}

