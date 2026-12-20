import { SITE, KEY_STATS } from "@/data/site";
import { CREATORS } from "@/data/creators";
import { EXPERIENCES } from "@/data/experiences";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Temporary hero section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <div className="space-y-8 max-w-4xl mx-auto">
          {/* Event name */}
          <h1 className="text-5xl md:text-7xl font-bold text-text-primary">
            {SITE.name}
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-text-secondary">
            45 days. 50 creators. One shot at turning your feed into a career.
          </p>

          {/* Dates */}
          <div className="text-lg text-text-muted">
            15 Jan – 28 Feb 2027
          </div>

          {/* Apply button placeholder */}
          <div className="pt-8">
            <button className="bg-gold hover:bg-gold-light text-background font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:scale-105 text-lg">
              Apply Now
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12">
            {KEY_STATS.map((stat, index) => (
              <div
                key={index}
                className="bg-surface border border-border rounded-lg p-6 hover:border-gold transition-colors"
              >
                <div className="text-3xl md:text-4xl font-bold text-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Build progress info */}
          <div className="pt-16 space-y-4">
            <div className="text-sm text-text-muted">
              🚧 Site under construction
            </div>
            <div className="bg-surface border border-gold/20 rounded-lg p-6 text-left max-w-2xl mx-auto">
              <h3 className="text-gold font-semibold mb-3">Build Progress:</h3>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li>✅ Phase 0-2 Complete (27%)</li>
                <li>✅ All content data ready ({CREATORS.length} creators)</li>
                <li>✅ {EXPERIENCES.length} experiences defined</li>
                <li>✅ Full 45-day calendar mapped</li>
                <li>🚧 Building components next...</li>
              </ul>
              <p className="mt-4 text-xs text-text-muted">
                See PROGRESS_REPORT.md for details
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
