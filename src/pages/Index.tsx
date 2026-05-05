import { useState, useEffect, useCallback } from "react";
import { Phone, MapPin, Clock, Star, Wrench, Lightbulb, Droplets, Shield, Sparkles, Hammer, Truck, CheckCircle2, Instagram, Facebook, X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import farAfter from "@/assets/far-after.png";
import farProcess from "@/assets/far-process.png";
import golfAfter from "@/assets/golf-after.png";
import passatBefore from "@/assets/passat-before.png";
import passatAfter from "@/assets/passat-after.png";
import drlBefore from "@/assets/drl-before.png";
import drlAfter from "@/assets/drl-after.png";
import workshop from "@/assets/workshop.png";
import galleryAudiLed from "@/assets/gallery-audi-led.png";
import gallerySharan from "@/assets/gallery-sharan.png";
import golfVHalogen from "@/assets/golf-v-halogen.mp4";

const services = [
  { icon: Sparkles, title: "Zamena stakla fara", desc: "Napuklo ili oštećeno staklo zamenjujemo precizno i bez tragova." },
  { icon: Droplets, title: "Zaptivna masa", desc: "Profesionalna zamena zaptivne mase — kraj vlazi i kondenzaciji." },
  { icon: Wrench, title: "Dubinsko čišćenje", desc: "Iznutra i spolja — vraćamo punu providnost i sjaj." },
  { icon: Lightbulb, title: "LED i Xenon sijalice", desc: "Ugradnja visokokvalitetnih sijalica i DRL modula." },
  { icon: Hammer, title: "Reparacija projektora", desc: "Popravka projektora, senila i hromiranih elemenata." },
  { icon: Shield, title: "Varenje plastike", desc: "Isključivo varenje", highlight: "kućišta i nosača farova", descAfter: "." },
];

const beforeAfter = [
  { before: passatBefore, after: passatAfter, label: "Passat — poliranje farova" },
  { before: drlBefore, after: drlAfter, label: "Audi — restauracija dnevnog svetla (DRL)" },
];

const socials = [
  { icon: Instagram, name: "@servis_farova_caki", url: "https://www.instagram.com/servis_farova_caki/", label: "Instagram" },
  { icon: Facebook, name: "Servis Farova Plastičar Čaki", url: "https://www.facebook.com/p/Servis-Farova-Plasticar-Caki-100057621812507/", label: "Facebook" },
];

const Index = () => {
  const galleryItems: { type: "image" | "video"; src: string; poster?: string; alt: string }[] = [
    { type: "image", src: farAfter, alt: "Restauriran Audi LED far" },
    { type: "image", src: farProcess, alt: "Proces poliranja fara" },
    { type: "image", src: golfAfter, alt: "Golf far posle restauracije" },
    { type: "image", src: workshop, alt: "Naša radionica" },
    { type: "image", src: galleryAudiLed, alt: "Audi LED far — detalj" },
    { type: "image", src: gallerySharan, alt: "VW Sharan u radionici" },
    { type: "video", src: golfVHalogen, poster: golfAfter, alt: "Golf V — halogeni farovi (video)" },
  ];

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(
    () => setLightboxIndex((i) => (i === null ? i : (i - 1 + galleryItems.length) % galleryItems.length)),
    [galleryItems.length]
  );
  const next = useCallback(
    () => setLightboxIndex((i) => (i === null ? i : (i + 1) % galleryItems.length)),
    [galleryItems.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, closeLightbox, prev, next]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Servis Farova Čaki logo" className="h-12 w-12 rounded-lg object-cover" />
            <div className="leading-tight">
              <div className="font-bold tracking-wide text-lg">SERVIS FAROVA</div>
              <div className="text-primary text-xs font-semibold tracking-[0.3em]">ČAKI · LOZNICA</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#usluge" className="hover:text-primary transition">Usluge</a>
            <a href="#radovi" className="hover:text-primary transition">Radovi</a>
            <a href="#kontakt" className="hover:text-primary transition">Kontakt</a>
          </div>
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary hover:bg-red-grad hover:border-primary transition">
                <s.icon className="h-4 w-4" />
              </a>
            ))}
            <Button asChild className="bg-red-grad hover:opacity-90 shadow-glow">
              <a href="tel:0621770679"><Phone className="mr-2 h-4 w-4" />Pozovi</a>
            </Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-hero relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-32 grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 bg-secondary border border-border rounded-full px-4 py-1.5 text-xs font-semibold mb-6">
              <Star className="h-3.5 w-3.5 fill-primary text-primary" />
              4.635 Google recenzija · 5/5
            </div>
            <h1 className="text-5xl md:text-7xl font-bold uppercase leading-[0.95] mb-6">
              <span className="block">Vraćamo <span className="text-primary">sjaj</span></span>
              <span className="block mt-3 md:mt-4">Vašim farovima.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg mb-8">
              Profesionalan <strong className="text-foreground">servis farova u Loznici</strong> — poliranje farova, LED i Xenon ugradnja, zamena stakla i restauracija. Uz <span className="text-foreground font-semibold">3 godine garancije</span>.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-red-grad hover:opacity-90 shadow-glow text-base">
                <a href="tel:0621770679"><Phone className="mr-2 h-5 w-5" />062 1770679</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base">
                <a href="#radovi">Pogledaj radove</a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 mt-10 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" />Garancija 3 godine</div>
              <div className="flex items-center gap-2"><Truck className="h-4 w-4 text-primary" />Slanje kurirom</div>
              <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-primary" />Sigurno pakovanje</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-red-grad opacity-20 blur-3xl rounded-full" />
            <img src={farAfter} alt="Restauriran Audi LED far" className="relative rounded-2xl shadow-card w-full object-cover aspect-[4/3]" />
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-card hidden sm:block">
              <div className="text-3xl font-bold text-primary">4.6K+</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Zadovoljnih klijenata</div>
            </div>
          </div>
        </div>
      </section>

      {/* USLUGE */}
      <section id="usluge" className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-14">
            <div className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">Šta radimo</div>
            <h2 className="text-4xl md:text-5xl font-bold uppercase">Servis farova Loznica — naše usluge</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <div key={s.title} className="group bg-card border border-border rounded-xl p-6 hover:border-primary/60 transition shadow-card">
                <div className="bg-red-grad inline-flex p-3 rounded-lg mb-4 shadow-glow">
                  <s.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {s.desc}
                  {s.highlight && <> <span className="text-primary font-semibold">{s.highlight}</span>{s.descAfter}</>}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-secondary border border-border rounded-xl p-6 flex flex-wrap items-center gap-4 justify-between">
            <p className="text-sm text-muted-foreground">
              Rešavamo i probleme sa <span className="text-foreground font-semibold">vlagom i kondenzacijom</span>, menjamo DRL module, LED tube i pokvarene diode.
            </p>
            <Button asChild variant="outline"><a href="#kontakt">Zakaži termin</a></Button>
          </div>
        </div>
      </section>

      {/* PRE / POSLE */}
      <section id="radovi" className="py-20 md:py-28 bg-secondary/40">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-14">
            <div className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">Pre / Posle</div>
            <h2 className="text-4xl md:text-5xl font-bold uppercase">Poliranje farova Loznica — pre i posle</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {beforeAfter.map((ba) => (
              <div key={ba.label} className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src={ba.before} alt={`${ba.label} pre`} loading="lazy" decoding="async" className="w-full h-56 sm:h-72 object-cover" />
                    <span className="absolute top-3 left-3 bg-background/80 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wider rounded">Pre</span>
                  </div>
                  <div className="relative">
                    <img src={ba.after} alt={`${ba.label} posle`} loading="lazy" decoding="async" className="w-full h-56 sm:h-72 object-cover" />
                    <span className="absolute top-3 left-3 bg-red-grad px-3 py-1 text-xs font-bold uppercase tracking-wider rounded">Posle</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold">{ba.label}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* GALERIJA */}
          <div className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-2">Galerija</div>
                <h3 className="text-2xl md:text-3xl font-bold uppercase">Naši radovi — LED i Xenon ugradnja, restauracija</h3>
              </div>
              <a href="https://www.instagram.com/servis_farova_caki/" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
                <Instagram className="h-4 w-4" /> Više na Instagramu
              </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {galleryItems.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="group relative rounded-xl overflow-hidden shadow-card w-full aspect-square focus:outline-none focus:ring-2 focus:ring-primary"
                  aria-label={`Otvori ${item.alt}`}
                >
                  <img
                    src={item.type === "video" ? (item.poster || farAfter) : item.src}
                    alt={item.alt}
                    loading="lazy" decoding="async" className="w-full h-full object-cover transition group-hover:scale-[1.05]"
                  />
                  {item.type === "video" && (
                    <span className="absolute inset-0 flex items-center justify-center bg-background/40">
                      <span className="bg-red-grad rounded-full p-3 shadow-glow">
                        <Play className="h-6 w-6 text-primary-foreground fill-current" />
                      </span>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* SOCIAL CTA */}
          <div className="mt-16 grid sm:grid-cols-2 gap-4">
            {socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                 className="group flex items-center gap-4 bg-card border border-border hover:border-primary rounded-2xl p-5 shadow-card transition">
                <div className="bg-red-grad p-4 rounded-xl shadow-glow">
                  <s.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Pratite nas na {s.label}</div>
                  <div className="font-bold truncate group-hover:text-primary transition">{s.name}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>


      {/* PROCES */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-14">
            <div className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">Kako radimo</div>
            <h2 className="text-4xl md:text-5xl font-bold uppercase">Proces u 4 koraka</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: "01", t: "Zakazivanje", d: "Pozovite nas i dogovorite termin." },
              { n: "02", t: "Dijagnostika", d: "Pregledamo far i predlažemo rešenje." },
              { n: "03", t: "Popravka", d: "Stručna restauracija u našoj radionici." },
              { n: "04", t: "Garancija 3 god.", d: "Vraćamo vam far kao nov." },
            ].map((step) => (
              <div key={step.n} className="relative bg-card border border-border rounded-xl p-6 shadow-card">
                <div className="text-6xl font-bold text-stroke text-transparent mb-2">{step.n}</div>
                <h3 className="font-bold text-xl mb-2">{step.t}</h3>
                <p className="text-sm text-muted-foreground">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" className="py-20 md:py-28 bg-hero">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-primary font-semibold uppercase tracking-[0.3em] text-xs mb-3">Kontakt</div>
              <h2 className="text-4xl md:text-5xl font-bold uppercase mb-6">Zakažite servis farova u Loznici</h2>
              <p className="text-muted-foreground mb-8 max-w-md">
                Radimo isključivo uz prethodno zakazivanje. Možete nam poslati farove i kurirskom službom — pažljivo ih pakujemo i sigurno vraćamo.
              </p>
              <div className="space-y-4">
                <a href="tel:0621770679" className="flex items-center gap-4 bg-card border border-border rounded-xl p-4 hover:border-primary transition">
                  <div className="bg-red-grad p-3 rounded-lg"><Phone className="h-5 w-5 text-primary-foreground" /></div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Telefon</div>
                    <div className="font-bold text-lg">062 1770679</div>
                  </div>
                </a>
                <div className="flex items-center gap-4 bg-card border border-border rounded-xl p-4">
                  <div className="bg-red-grad p-3 rounded-lg"><MapPin className="h-5 w-5 text-primary-foreground" /></div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Adresa</div>
                    <div className="font-bold">Vere Bajan 84, Loznica 15300</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-card border border-border rounded-xl p-4">
                  <div className="bg-red-grad p-3 rounded-lg"><Clock className="h-5 w-5 text-primary-foreground" /></div>
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Radno vreme</div>
                    <div className="font-bold">Pon–Sub · od 8h (uz najavu)</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-border shadow-card aspect-square">
              <iframe
                title="Lokacija Servis Farova Čaki"
                src="https://www.google.com/maps?q=Vere+Bajan+84,+Loznica&output=embed"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="h-8 w-8 rounded" />
            <span>© {new Date().getFullYear()} Servis Farova Čaki — Loznica</span>
          </div>
          <div>Sva prava zadržana.</div>
        </div>
      </footer>

      {/* LIGHTBOX */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 h-11 w-11 rounded-full bg-card border border-border hover:bg-red-grad hover:border-primary flex items-center justify-center transition"
            aria-label="Zatvori"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-card border border-border hover:bg-red-grad hover:border-primary flex items-center justify-center transition"
            aria-label="Prethodna"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-card border border-border hover:bg-red-grad hover:border-primary flex items-center justify-center transition"
            aria-label="Sledeća"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <div className="max-w-5xl w-full max-h-[85vh] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {galleryItems[lightboxIndex].type === "video" ? (
              <video
                key={galleryItems[lightboxIndex].src}
                src={galleryItems[lightboxIndex].src}
                poster={galleryItems[lightboxIndex].poster}
                controls
                autoPlay
                playsInline
                className="max-h-[85vh] w-auto max-w-full rounded-xl shadow-card"
              />
            ) : (
              <img
                src={galleryItems[lightboxIndex].src}
                alt={galleryItems[lightboxIndex].alt}
                className="max-h-[85vh] w-auto max-w-full rounded-xl shadow-card object-contain"
              />
            )}
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-muted-foreground bg-card/80 border border-border px-3 py-1.5 rounded-full">
            {lightboxIndex + 1} / {galleryItems.length}
          </div>
        </div>
      )}
    </div>
  );
};

export default Index;
