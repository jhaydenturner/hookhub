import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HookGrid from "@/components/HookGrid";
import hooksData from "@/data/hooks.json";
import { Hook } from "@/types";

const HomePage = () => {
  const hooks: Hook[] = hooksData as Hook[];

  return (
    <div className="min-h-screen bg-zinc-950">
      <Header />
      <main>
        <HeroSection />
        <HookGrid hooks={hooks} />
      </main>
      <footer className="border-t border-zinc-800 bg-zinc-950 py-6">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-zinc-500 sm:px-6 lg:px-8">
          <p>HookHub - Discover Claude Code Hooks</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
