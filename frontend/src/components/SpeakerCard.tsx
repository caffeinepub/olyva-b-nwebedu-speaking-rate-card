import { Phone, Mail, CheckCircle } from 'lucide-react';

const PRIMARY_PHOTO = '/assets/Screenshot_20260219-170801_1.jpg';
const SECONDARY_PHOTO = '/assets/Screenshot_20260224-145701.jpg';
const SPEAKING_PHOTO = '/assets/FB_IMG_1769951865423.jpg';
const RH_LOGO = '/assets/generated/rh-logo.dim_120x120.png';
const GOLD_DIVIDER = '/assets/generated/gold-divider.dim_800x4.png';

const engagements = [
  {
    category: 'Universities & Tertiary Institutions',
    price: '₦150,000',
    duration: '45–60 minutes',
    icon: '🎓',
  },
  {
    category: 'Churches & Faith-Based Organizations',
    price: '₦300,000',
    duration: '60–90 minutes',
    icon: '✝',
  },
  {
    category: 'Corporate Organizations',
    price: '₦500,000',
    duration: '60–90 minutes',
    icon: '🏢',
  },
];

const bookingTerms = [
  'Honorarium covers speaking engagement only.',
  'Logistics and travel (if outside location) are discussed separately.',
  'A 50% booking confirmation fee is required.',
];

export default function SpeakerCard() {
  return (
    <div
      id="speaker-card"
      className="card-root w-full max-w-[680px] bg-brand-cream shadow-2xl overflow-hidden"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* ── TOP GOLD ACCENT LINE ── */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-navy via-brand-gold to-brand-wine" />

      {/* ══════════════════════════════════════════
          SECTION 1 – HEADER
      ══════════════════════════════════════════ */}
      <div className="bg-brand-navy relative overflow-hidden">
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-gold via-transparent to-transparent pointer-events-none" />

        <div className="relative flex flex-col sm:flex-row items-center sm:items-stretch gap-0">
          {/* Primary Photo */}
          <div className="relative flex-shrink-0 w-full sm:w-56 h-72 sm:h-auto overflow-hidden">
            <img
              src={PRIMARY_PHOTO}
              alt="Olyva B. Nwebedu"
              className="w-full h-full object-cover object-top"
              style={{ objectPosition: '50% 15%' }}
            />
            {/* Gold border overlay on right edge */}
            <div className="absolute inset-y-0 right-0 w-1 bg-brand-gold hidden sm:block" />
          </div>

          {/* Header Text Block */}
          <div className="flex-1 flex flex-col justify-center px-6 py-8 sm:py-10">
            {/* RH Logo + Brand */}
            <div className="flex items-center gap-3 mb-5">
              <img
                src={RH_LOGO}
                alt="RH Logo"
                className="w-12 h-12 rounded-full object-cover border border-brand-gold/60"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              {/* Fallback RH monogram */}
              <div
                className="w-12 h-12 rounded-full border-2 border-brand-gold items-center justify-center bg-brand-navy hidden"
                style={{ display: 'none' }}
              >
                <span className="text-brand-gold font-serif font-bold text-lg leading-none">RH</span>
              </div>
              <div>
                <p className="text-brand-gold font-sans text-xs tracking-[0.2em] uppercase font-semibold">
                  Relationship Hub
                </p>
                <p className="text-brand-cream/50 font-sans text-[10px] tracking-widest uppercase">
                  Neat Edifice Limited
                </p>
              </div>
            </div>

            {/* Name */}
            <h1
              className="text-brand-cream font-serif text-3xl sm:text-4xl font-bold leading-tight mb-2"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", letterSpacing: '-0.01em' }}
            >
              Olyva B. Nwebedu
            </h1>

            {/* Gold accent line under name */}
            <div className="flex items-center gap-2 mb-3">
              <div className="h-px w-8 bg-brand-gold" />
              <div className="h-px flex-1 bg-brand-gold/30" />
            </div>

            {/* Title */}
            <p className="text-brand-gold font-sans text-sm sm:text-base font-semibold tracking-wide mb-4">
              Relationship Coach&nbsp;|&nbsp;Speaker&nbsp;|&nbsp;Author
            </p>

            {/* Tagline */}
            <p className="text-brand-cream/70 font-sans text-xs sm:text-sm italic leading-relaxed">
              "Building strong foundations, emotional safety,<br className="hidden sm:block" />
              trust and intentional choices."
            </p>
          </div>
        </div>

        {/* Gold divider image */}
        <img
          src={GOLD_DIVIDER}
          alt=""
          className="w-full h-1 object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        />
        {/* CSS fallback divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-gold to-transparent" />
      </div>

      {/* ══════════════════════════════════════════
          SECTION 2 – ABOUT PROFILE
      ══════════════════════════════════════════ */}
      <div className="bg-brand-cream px-6 sm:px-10 py-8">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          {/* Text Content */}
          <div className="flex-1">
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-brand-wine font-serif font-bold text-xs tracking-[0.25em] uppercase"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                About
              </span>
              <div className="h-px flex-1 bg-brand-wine/30" />
            </div>

            <p className="text-brand-navy/85 font-sans text-sm leading-relaxed">
              Olyva B. Nwebedu is a relationship coach, speaker, and author passionate about helping
              individuals and couples build healthy, intentional, and emotionally safe relationships.
              He is the founder of{' '}
              <span className="text-brand-wine font-semibold">Relationship Hub (RH)</span> and the
              convener of{' '}
              <span className="text-brand-wine font-semibold">My Marriage Must Work Conference</span>.
              Through practical teaching and real-life insights, he empowers people to build strong
              foundations that last.
            </p>
          </div>

          {/* Secondary Photo */}
          <div className="flex-shrink-0 w-28 sm:w-32">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-brand-gold via-brand-wine to-brand-navy rounded-sm opacity-60" />
              <img
                src={SECONDARY_PHOTO}
                alt="Olyva B. Nwebedu"
                className="relative w-full aspect-[3/4] object-cover object-top rounded-sm"
                style={{ objectPosition: '50% 10%' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div className="px-6 sm:px-10">
        <img
          src={GOLD_DIVIDER}
          alt=""
          className="w-full h-px object-cover opacity-60"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
      </div>

      {/* ══════════════════════════════════════════
          SECTION 3 – ENGAGEMENT CATEGORIES
      ══════════════════════════════════════════ */}
      <div className="bg-brand-cream px-6 sm:px-10 py-8">
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-6">
          <span
            className="text-brand-wine font-serif font-bold text-xs tracking-[0.25em] uppercase"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Engagement Categories &amp; Honorarium
          </span>
          <div className="h-px flex-1 bg-brand-wine/30" />
        </div>

        {/* Speaking at podium decorative image */}
        <div className="relative mb-6 rounded-sm overflow-hidden h-28 sm:h-36">
          <img
            src={SPEAKING_PHOTO}
            alt="Olyva speaking at an event"
            className="w-full h-full object-cover object-center"
            style={{ objectPosition: '50% 20%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/80 via-brand-navy/40 to-transparent" />
          <div className="absolute inset-0 flex items-center px-6">
            <p className="text-brand-cream font-sans text-xs sm:text-sm italic opacity-90 max-w-xs">
              "Empowering audiences with practical insights on relationships and intentional living."
            </p>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {engagements.map((item, idx) => (
            <div
              key={idx}
              className="relative bg-brand-navy rounded-sm overflow-hidden border border-brand-gold/30 hover:border-brand-gold/70 transition-all duration-200"
            >
              {/* Top accent bar */}
              <div className="h-1 w-full bg-gradient-to-r from-brand-gold via-brand-wine to-brand-gold" />

              <div className="p-4 flex flex-col items-center text-center gap-2">
                {/* Category Name */}
                <p className="text-brand-cream font-sans text-xs font-semibold leading-snug tracking-wide uppercase min-h-[2.5rem] flex items-center">
                  {item.category}
                </p>

                {/* Thin gold line */}
                <div className="w-8 h-px bg-brand-gold/60" />

                {/* Price */}
                <p
                  className="text-brand-gold font-serif font-bold text-2xl sm:text-3xl leading-none"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  {item.price}
                </p>

                {/* Duration */}
                <p className="text-brand-cream/60 font-sans text-[11px] tracking-wide">
                  Duration: {item.duration}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gold divider */}
      <div className="px-6 sm:px-10">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
      </div>

      {/* ══════════════════════════════════════════
          SECTION 4 – BOOKING TERMS
      ══════════════════════════════════════════ */}
      <div className="bg-brand-cream px-6 sm:px-10 py-7">
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-brand-wine font-serif font-bold text-xs tracking-[0.25em] uppercase"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Booking Terms
          </span>
          <div className="h-px flex-1 bg-brand-wine/30" />
        </div>

        <ul className="space-y-3">
          {bookingTerms.map((term, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <CheckCircle
                size={15}
                className="flex-shrink-0 mt-0.5 text-brand-gold"
                strokeWidth={2.5}
              />
              <p className="text-brand-navy/80 font-sans text-sm leading-relaxed">{term}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* ══════════════════════════════════════════
          SECTION 5 – CONTACT DETAILS
      ══════════════════════════════════════════ */}
      <div className="bg-brand-navy relative overflow-hidden">
        {/* Top gold line */}
        <img
          src={GOLD_DIVIDER}
          alt=""
          className="w-full h-1 object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        />
        <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-gold to-transparent" />

        <div className="px-6 sm:px-10 py-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* RH Logo + Branding */}
            <div className="flex-shrink-0 flex flex-col items-center gap-2">
              <img
                src={RH_LOGO}
                alt="RH Logo"
                className="w-16 h-16 rounded-full object-cover border-2 border-brand-gold/70"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              {/* Fallback */}
              <div
                className="w-16 h-16 rounded-full border-2 border-brand-gold items-center justify-center bg-brand-navy/80 hidden"
                style={{ display: 'none' }}
              >
                <span className="text-brand-gold font-serif font-bold text-2xl leading-none">RH</span>
              </div>
              {/* "Relationship Hub" label — full gold, fully visible */}
              <p className="text-brand-gold font-sans text-[10px] tracking-widest uppercase text-center font-semibold">
                Relationship Hub
              </p>
            </div>

            {/* Vertical divider */}
            <div className="hidden sm:block w-px self-stretch bg-brand-gold/20" />

            {/* Contact Info */}
            <div className="flex-1 flex flex-col gap-3 items-center sm:items-start">
              {/* Name — bold gold */}
              <h3
                className="text-brand-gold font-serif font-bold text-xl sm:text-2xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Olyva B. Nwebedu
              </h3>

              {/* Phone — full cream, high contrast */}
              <div className="flex items-center gap-2 font-sans text-sm">
                <Phone size={14} className="text-brand-gold flex-shrink-0" strokeWidth={2} />
                <span className="text-brand-cream font-medium">09159650164 | 07085408939</span>
              </div>

              {/* Email — full cream, high contrast */}
              <div className="flex items-center gap-2 font-sans text-sm">
                <Mail size={14} className="text-brand-gold flex-shrink-0" strokeWidth={2} />
                <span className="text-brand-cream font-medium">olyvanwebedu@gmail.com</span>
              </div>

              {/* "Neat Edifice Limited" — light cream, clearly visible */}
              <p className="text-brand-cream/80 font-sans text-[11px] tracking-widest uppercase mt-1 font-semibold">
                Neat Edifice Limited
              </p>
            </div>
          </div>
        </div>

        {/* Bottom gold accent line */}
        <div className="h-1 w-full bg-gradient-to-r from-brand-wine via-brand-gold to-brand-navy" />
      </div>
    </div>
  );
}
