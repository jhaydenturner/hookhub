import HookCard from '@/components/HookCard';
import Hero from '@/components/Hero';
import { Hook } from '@/types/hook';
import hooksData from '@/data/hooks.json';

export default function Home() {
  const hooks: Hook[] = hooksData.hooks as Hook[];
  const featuredHooks = hooks.filter(hook => hook.featured);
  const regularHooks = hooks.filter(hook => !hook.featured);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-[#faf9f5]/80 dark:bg-[#141413]/80 backdrop-blur-md border-b border-[#e8e6dc] dark:border-[#b0aea5]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#d97757] flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <span className="text-xl font-bold text-[#141413] dark:text-[#faf9f5] font-[family-name:var(--font-poppins)]">
                HookHub
              </span>
            </div>
            <div className="flex-1 max-w-md">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b0aea5]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="search"
                  placeholder="Search hooks..."
                  className="w-full pl-10 pr-4 py-2 border border-[#e8e6dc] dark:border-[#b0aea5]/20 rounded-full bg-white/60 dark:bg-[#141413]/60 text-[#141413] dark:text-[#faf9f5] placeholder-[#b0aea5] focus:ring-2 focus:ring-[#d97757]/40 focus:border-[#d97757]/40 transition-all text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <Hero />

      {/* Hook listings */}
      <main id="hooks" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {featuredHooks.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-semibold text-[#141413] dark:text-[#faf9f5] mb-6 font-[family-name:var(--font-poppins)]">
              Featured Hooks
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredHooks.map((hook) => (
                <HookCard key={hook.id} hook={hook} />
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl font-semibold text-[#141413] dark:text-[#faf9f5] mb-6 font-[family-name:var(--font-poppins)]">
            All Hooks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {regularHooks.map((hook) => (
              <HookCard key={hook.id} hook={hook} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
