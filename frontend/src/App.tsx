import SpeakerCard from './components/SpeakerCard';

export default function App() {
  return (
    <div className="min-h-screen bg-page-bg flex flex-col items-center justify-start py-8 px-4">
      {/* Export Button - hidden in print */}
      <div className="no-print mb-6 flex gap-3">
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-6 py-3 bg-brand-navy text-brand-gold border border-brand-gold font-sans font-semibold text-sm tracking-widest uppercase rounded-sm hover:bg-brand-gold hover:text-brand-navy transition-all duration-200 shadow-lg"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 6 2 18 2 18 9"/>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/>
            <rect x="6" y="14" width="12" height="8"/>
          </svg>
          Export / Download
        </button>
      </div>

      <SpeakerCard />

      {/* Footer - hidden in print */}
      <footer className="no-print mt-8 text-center text-xs text-brand-navy/50 font-sans pb-6">
        <p>
          © {new Date().getFullYear()} Neat Edifice Limited · Built with{' '}
          <span className="text-brand-wine">♥</span> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'olyva-rate-card')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-gold hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
