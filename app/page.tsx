import {
  Calculator,
  FileText,
  Send,
  CheckCircle,
  Ruler,
  Palette,
  Clock,
  Shield,
  ArrowRight,
} from 'lucide-react';

const APP_URL = 'https://app.schildercalc.nl';

export default function HomePage() {
  return (
    <>
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-navy/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <span className="font-display text-xl font-bold text-white">SchilderCalc</span>
          <div className="flex items-center gap-4">
            <a href="#features" className="hidden text-sm text-white/70 transition-colors hover:text-white sm:block">
              Features
            </a>
            <a href="#hoe-het-werkt" className="hidden text-sm text-white/70 transition-colors hover:text-white sm:block">
              Hoe het werkt
            </a>
            <a href="#prijzen" className="hidden text-sm text-white/70 transition-colors hover:text-white sm:block">
              Prijzen
            </a>
            <a
              href={`${APP_URL}/dashboard`}
              className="rounded-card bg-copper px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-copper-mid"
            >
              Inloggen
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-navy/75" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <h1 className="font-display text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Calculeer. Offreer.
            <br />
            <span className="text-copper">Schilder.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
            Professionele calculaties en offertes voor schilders op basis van OHD-normen.
            In minuten klaar, niet in uren.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href={`${APP_URL}/aanmelden`}
              className="flex items-center gap-2 rounded-card bg-copper px-8 py-4 font-medium text-white transition-colors hover:bg-copper-mid"
            >
              Gratis proberen
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#hoe-het-werkt"
              className="rounded-card border border-white/30 px-8 py-4 font-medium text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              Bekijk hoe het werkt
            </a>
          </div>
          <p className="mt-4 text-sm text-white/50">Geen creditcard nodig · 3 gratis calculaties</p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-surface-2 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">
              Alles wat je nodig hebt
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-navy/60">
              Van calculatie tot akkoord — SchilderCalc dekt het hele offertetraject.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <Feature
              icon={Calculator}
              title="OHD-normering"
              description="Calculeer op basis van officiële OHD-codes. Toeslagen voor verdieping, bereikbaarheid, conditie en kleur worden automatisch verwerkt."
            />
            <Feature
              icon={Ruler}
              title="Eigen normen"
              description="Pas tijdnormen en materiaalprijzen aan per OHD-code. Jouw bedrijf, jouw tarieven."
            />
            <Feature
              icon={FileText}
              title="Professionele PDF offertes"
              description="Genereer offertes met je eigen logo, kleuren en voorwaarden. Eén klik en je offerte is klaar."
            />
            <Feature
              icon={Send}
              title="Direct versturen"
              description="Verstuur offertes per e-mail met een persoonlijk bericht. De klant ontvangt een link naar het klantportaal."
            />
            <Feature
              icon={CheckCircle}
              title="Digitaal akkoord"
              description="Klanten bekijken de offerte online en geven akkoord met naam en handtekening. Jij ziet direct de status."
            />
            <Feature
              icon={Palette}
              title="Eigen huisstijl"
              description="Upload je logo, kies je kleuren en lettertype. Elke offerte ziet er professioneel uit."
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="hoe-het-werkt" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">
              In 4 stappen naar een offerte
            </h2>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Step number="1" title="Calculeer" description="Voeg elementen toe met OHD-codes, hoeveelheden en toeslagen. De prijs wordt live berekend." />
            <Step number="2" title="Genereer" description="Klik op 'Offerte genereren' en ontvang een professionele PDF met je bedrijfsbranding." />
            <Step number="3" title="Verstuur" description="Stuur de offerte per e-mail naar je klant met een persoonlijk bericht." />
            <Step number="4" title="Akkoord" description="De klant bekijkt de offerte online en geeft digitaal akkoord met een handtekening." />
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="bg-navy py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="flex justify-center gap-12">
            <Stat value="33+" label="OHD-codes" />
            <Stat value="< 5 min" label="per offerte" />
            <Stat value="100%" label="digitaal" />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="prijzen" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">
              Eenvoudige prijzen
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-navy/60">
              Start gratis. Upgrade wanneer je wilt.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <PriceCard
              name="Proberen"
              price="Gratis"
              period=""
              features={['3 calculaties per maand', '1 gebruiker', 'PDF offertes']}
              cta="Gratis starten"
              highlighted={false}
            />
            <PriceCard
              name="Starter"
              price="€29"
              period="/maand"
              features={['20 calculaties per maand', '1 gebruiker', 'PDF offertes', 'E-mail versturen']}
              cta="Start nu"
              highlighted={false}
            />
            <PriceCard
              name="Pro"
              price="€59"
              period="/maand"
              features={['Onbeperkt calculaties', '3 gebruikers', 'Klantportaal', 'Digitaal akkoord', 'Eigen branding']}
              cta="Start nu"
              highlighted={true}
            />
            <PriceCard
              name="Bedrijf"
              price="€99"
              period="/maand"
              features={['Onbeperkt calculaties', 'Onbeperkt gebruikers', 'Alles van Pro', 'Prioriteit support']}
              cta="Neem contact op"
              highlighted={false}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-copper py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Klaar om professioneler te offreren?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Probeer SchilderCalc gratis. Geen creditcard nodig, direct aan de slag.
          </p>
          <a
            href={`${APP_URL}/aanmelden`}
            className="mt-8 inline-flex items-center gap-2 rounded-card bg-white px-8 py-4 font-medium text-copper transition-colors hover:bg-surface-2"
          >
            Gratis proberen
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface-2 py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <span className="font-display text-lg font-bold text-navy">SchilderCalc</span>
            <div className="flex items-center gap-6 text-sm text-navy/60">
              <a href="#features" className="transition-colors hover:text-navy">Features</a>
              <a href="#prijzen" className="transition-colors hover:text-navy">Prijzen</a>
              <a href={`${APP_URL}/dashboard`} className="transition-colors hover:text-navy">Inloggen</a>
            </div>
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-border pt-8 text-sm text-navy/40 sm:flex-row">
            <p>&copy; {new Date().getFullYear()} SchilderCalc. Alle rechten voorbehouden.</p>
            <div className="flex gap-4">
              <a href="/privacy" className="transition-colors hover:text-navy">Privacy</a>
              <a href="/voorwaarden" className="transition-colors hover:text-navy">Voorwaarden</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

function Feature({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-card border border-border bg-surface p-6">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-copper-light">
        <Icon className="h-6 w-6 text-copper" />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-navy/60">{description}</p>
    </div>
  );
}

function Step({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-copper font-display text-xl font-bold text-white">
        {number}
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-navy/60">{description}</p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-4xl font-bold text-white">{value}</p>
      <p className="mt-1 text-sm text-white/60">{label}</p>
    </div>
  );
}

function PriceCard({
  name,
  price,
  period,
  features,
  cta,
  highlighted,
}: {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}) {
  return (
    <div
      className={`rounded-card border p-6 ${
        highlighted
          ? 'border-copper bg-surface shadow-lg ring-2 ring-copper/20'
          : 'border-border bg-surface'
      }`}
    >
      {highlighted && (
        <span className="mb-4 inline-block rounded-full bg-copper px-3 py-1 text-xs font-medium text-white">
          Populair
        </span>
      )}
      <h3 className="font-display text-lg font-bold text-navy">{name}</h3>
      <div className="mt-2">
        <span className="font-display text-3xl font-bold text-navy">{price}</span>
        <span className="text-sm text-navy/60">{period}</span>
      </div>
      <ul className="mt-6 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-navy/80">
            <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
            {f}
          </li>
        ))}
      </ul>
      <a
        href={`${APP_URL}/aanmelden`}
        className={`mt-6 block rounded-card py-3 text-center text-sm font-medium transition-colors ${
          highlighted
            ? 'bg-copper text-white hover:bg-copper-mid'
            : 'border border-border text-navy hover:border-copper/30'
        }`}
      >
        {cta}
      </a>
    </div>
  );
}
