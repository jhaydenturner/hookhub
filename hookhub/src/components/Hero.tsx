export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#faf9f5] dark:bg-[#141413]">
      {/* Organic background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#d97757]/10 dark:bg-[#d97757]/5 blur-3xl animate-drift" />
        <div className="absolute top-1/2 -left-48 w-[600px] h-[600px] rounded-full bg-[#6a9bcc]/10 dark:bg-[#6a9bcc]/5 blur-3xl animate-drift-slow" />
        <div className="absolute -bottom-24 right-1/3 w-[400px] h-[400px] rounded-full bg-[#788c5d]/8 dark:bg-[#788c5d]/5 blur-3xl animate-drift-reverse" />
      </div>

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle, #141413 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
        <div className="text-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d97757]/10 dark:bg-[#d97757]/15 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#d97757] animate-pulse" />
            <span className="text-sm font-medium tracking-wide text-[#d97757] font-[family-name:var(--font-poppins)]">
              Community-Powered
            </span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#141413] dark:text-[#faf9f5] mb-6 font-[family-name:var(--font-poppins)] leading-[1.1]">
            Discover hooks for{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-[#d97757]">Claude Code</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-[#d97757]/15 dark:bg-[#d97757]/20 -skew-x-3 rounded-sm" />
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-[#b0aea5] dark:text-[#b0aea5] leading-relaxed mb-10 font-[family-name:var(--font-lora)]">
            Browse, share, and integrate community-driven hooks that extend your
            Claude Code workflows. From monitoring to security, find the perfect
            hook for every task.
          </p>

          {/* CTA group */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#hooks"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-[#d97757] hover:bg-[#c4684a] text-white font-semibold rounded-full transition-all duration-300 shadow-lg shadow-[#d97757]/20 hover:shadow-xl hover:shadow-[#d97757]/30 font-[family-name:var(--font-poppins)] text-sm tracking-wide"
            >
              Explore Hooks
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="https://docs.anthropic.com/en/docs/claude-code/hooks"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 border border-[#e8e6dc] dark:border-[#b0aea5]/20 text-[#141413] dark:text-[#faf9f5] hover:bg-[#e8e6dc]/50 dark:hover:bg-[#b0aea5]/10 font-semibold rounded-full transition-all duration-300 font-[family-name:var(--font-poppins)] text-sm tracking-wide"
            >
              Read the Docs
            </a>
          </div>

          {/* Stats row */}
          <div className="mt-14 pt-8 border-t border-[#e8e6dc] dark:border-[#b0aea5]/15 flex items-center justify-center gap-8 sm:gap-16">
            {[
              { value: '12+', label: 'Hooks' },
              { value: '8', label: 'Categories' },
              { value: '5', label: 'Languages' },
            ].map((stat, i) => (
              <div key={stat.label} className="text-center flex items-center gap-8 sm:gap-16">
                {i > 0 && <div className="w-px h-8 bg-[#e8e6dc] dark:bg-[#b0aea5]/15 -ml-8 sm:-ml-16" />}
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#141413] dark:text-[#faf9f5] font-[family-name:var(--font-poppins)]">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-[#b0aea5] tracking-wide mt-1 font-[family-name:var(--font-lora)]">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade to page background */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 dark:from-gray-900 to-transparent" />
    </section>
  );
}
