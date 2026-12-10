import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Route as RouteIcon, Fuel, Wrench, Gauge, Users, Play, Apple, CloudSun, Target, MapPin, Mail, Search, MessageCircle, Bell, ShieldCheck, Check, Music2, Headphones } from "lucide-react";
import hero from "@/assets/hero-ride.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RideMind — Ο ψηφιακός συνοδηγός του μοτοσικλετιστή" },
      { name: "description", content: "Καταγραφή βόλτας, καύσιμα, services, καιρός 10 ημερών, σύνδεση OBD και η Παρέα για να οργανώνεις βόλτες με άλλους αναβάτες." },
      { property: "og:title", content: "RideMind — Ο συνοδηγός σου" },
      { property: "og:description", content: "Βόλτες, καύσιμα, services, OBD και Παρέα σε μία εφαρμογή." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Lang = "el" | "en" | "es";
const EMAIL = "info@ridemind.eu";
const INSTAGRAM = "https://www.instagram.com/ridemind.eu";
const TIKTOK = "https://www.tiktok.com/@ridemind.eu";
const SPOTIFY = "https://open.spotify.com/track/0AfzNevcBXTFryGt7bMdPa";
const LOGO = "/icon-192.png";
const PLAY_STORE = "https://play.google.com/store/apps/details?id=gr.ridemind.app";
const APP_STORE = "https://apps.apple.com/app/id6842611079";

const t = {
  el: {
    download: "Κατέβασε",
    tagline: "Ο ψηφιακός συνοδηγός σου",
    h1: "Οδήγα. Εμείς κρατάμε τα υπόλοιπα.",
    sub: "Βόλτες, καύσιμα, services, καιρός και ζωντανά δεδομένα κινητήρα μέσω OBD. Και η Παρέα σου για να οργανώνετε βόλτες μαζί.",
    android: "Κατέβασε για Android",
    ios: "Κατέβασε για iOS",
    weather: "Καιρός 10 ημερών, με βαθμό για κάθε ώρα βόλτας",
    alt: "Μοτοσικλέτα σε ορεινό δρόμο τη νύχτα",
    numbers: "Η μηχανή σου σε αριθμούς",
    stats: ["Συνολικά χιλιόμετρα", "ανά 100 km", "κόστος / km"],
    what: "Τι κάνει το RideMind",
    h2a: "Όλη η μηχανή σου,",
    h2b: "σε ένα app.",
    features: [
      ["Καταγραφή βόλτας", "Διαδρομή, χιλιόμετρα, ταχύτητα και κλίση. Κάθε βόλτα αποθηκεύεται με GPS, και η ανίχνευση πτώσης με SOS είναι πάντα δωρεάν."],
      ["Κατανάλωση καυσίμου", "Καταχώρησε γεμίσματα και δες πραγματική κατανάλωση, αυτονομία και κόστος ανά χιλιόμετρο."],
      ["Garage & υπενθυμίσεις", "Κάθε service με εργασίες, ανταλλακτικά και έξοδα, και υπενθυμίσεις για ΚΤΕΟ, τέλη κυκλοφορίας, ασφάλεια και service."],
      ["Σύνδεση OBD", "Ζωντανά όργανα για στροφές, θερμοκρασίες, μπαταρία και κωδικούς βλαβών, με συμβατό αντάπτορα OBD, για πλήρη εικόνα του κινητήρα. Στο Pro."],
      ["Καιρός για βόλτα", "Πρόγνωση 10 ημερών με βαθμό για κάθε ώρα, ώστε να διαλέγεις πότε αξίζει να βγεις."],
      ["Η εβδομάδα σου", "Εβδομαδιαίος στόχος και κάρτα «Η εβδομάδα μου» για να μοιραστείς τα χιλιόμετρά σου σε Story."],
    ],
    crewBadge: "Για αναβάτες 18+",
    socialTitle: "RideMind Παρέα",
    socialText: "Φτιάξε προφίλ, βρες αναβάτες στον νομό σου και οργάνωσε βόλτες με την παρέα σου, χωρίς να βγαίνεις από την εφαρμογή.",
    crewItems: [
      ["Παρέες", "Κλειστές με κωδικό πρόσκλησης ή ανοιχτές για αναβάτες του νομού σου."],
      ["Βόλτες", "Σημείο συνάντησης, προορισμός, καιρός και κατηγορία (χαλαρή, off-road, touring). Όλοι απαντούν «Έρχομαι» ή «Ίσως»."],
      ["Βρες αναβάτες", "Αναζήτηση στον νομό σου. Εμφανίζεσαι μόνο αν το επιτρέψεις εσύ."],
      ["Μηνύματα φίλων", "Συνομιλία μεταξύ φίλων. Τα μηνύματα σβήνονται αυτόματα μετά από 7 ημέρες."],
      ["Ειδοποιήσεις", "Για αιτήματα φιλίας, νέες βόλτες και ακυρώσεις."],
      ["Ασφάλεια κοινότητας", "Αναφορά και αποκλεισμός χρήστη, και πλήρης διαγραφή του προφίλ σου όποτε θέλεις."],
    ],
    proLabel: "RideMind Pro",
    proTitle: "Ένα Pro, μία φορά.",
    proText: "7,29 € εφάπαξ, με 3 ημέρες δωρεάν δοκιμή. Χωρίς συνδρομή.",
    proFree: "Δωρεάν",
    proFreeItems: ["5 αποθηκευμένες βόλτες τον μήνα", "Μία μηχανή στο garage", "Καύσιμα, services, υπενθυμίσεις και καιρός", "SOS, ανίχνευση πτώσης και Παρέα"],
    proPro: "Pro",
    proProItems: ["Σύνδεση OBD και όλα τα όργανα", "Απεριόριστες βόλτες και γράφημα βόλτας", "Πολλές μηχανές", "Backup στο cloud"],
    contact: "Επικοινωνία",
    contactText: "Ερωτήσεις και ιδέες; Γράψε μας.",
    footer: "Ο ψηφιακός συνοδηγός σου",
    legal: "Νομικά",
    terms: "Όροι χρήσης",
    privacy: "Πολιτική απορρήτου",
    deleteAcc: "Διαγραφή λογαριασμού",
    follow: "Ακολούθησέ μας",
    rights: "Με την επιφύλαξη παντός δικαιώματος.",
    owner: "Το όνομα και το λογότυπο RideMind ανήκουν στον δημιουργό της εφαρμογής.",
  },
  en: {
    download: "Download",
    tagline: "Your digital co-rider",
    h1: "You ride. We handle the rest.",
    sub: "Rides, fuel, services, weather and live engine data via OBD. Plus your Crew, to organise rides together.",
    android: "Download for Android",
    ios: "Download for iOS",
    weather: "10-day weather, with a score for every riding hour",
    alt: "Motorcycle on a mountain road at night",
    numbers: "Your bike in numbers",
    stats: ["Total kilometres", "per 100 km", "cost / km"],
    what: "What RideMind does",
    h2a: "Your whole bike,",
    h2b: "in one app.",
    features: [
      ["Ride tracking", "Route, distance, speed and lean angle. Every ride is saved with GPS, and SOS crash detection is always free."],
      ["Fuel consumption", "Log fill-ups and see real consumption, range and cost per kilometre."],
      ["Garage & reminders", "Every service with work done, parts and costs, plus reminders for inspection, road tax, insurance and servicing."],
      ["OBD connection", "Live gauges for RPM, temperatures, battery and fault codes, with a compatible OBD adapter, for a full picture of the engine. In Pro."],
      ["Riding weather", "A 10-day forecast with a score for every hour, so you can pick the best time to ride."],
      ["Your week", "A weekly goal and a «My week» card to share your kilometres as a Story."],
    ],
    crewBadge: "For riders 18+",
    socialTitle: "RideMind Crew",
    socialText: "Create a profile, find riders in your area and organise rides with your crew, without leaving the app.",
    crewItems: [
      ["Crews", "Closed with an invite code, or open to riders in your area."],
      ["Rides", "Meeting point, destination, weather and category (relaxed, off-road, touring). Everyone replies «I'm coming» or «Maybe»."],
      ["Find riders", "Search your area. You only appear if you allow it."],
      ["Friend messages", "Chat between friends. Messages are deleted automatically after 7 days."],
      ["Notifications", "For friend requests, new rides and cancellations."],
      ["Community safety", "Report and block users, and fully delete your profile whenever you want."],
    ],
    proLabel: "RideMind Pro",
    proTitle: "One Pro, one payment.",
    proText: "€7.29 one-time, with a 3-day free trial. No subscription.",
    proFree: "Free",
    proFreeItems: ["5 saved rides per month", "One bike in the garage", "Fuel, services, reminders and weather", "SOS, crash detection and Crew"],
    proPro: "Pro",
    proProItems: ["OBD connection and all gauges", "Unlimited rides and ride chart", "Multiple bikes", "Cloud backup"],
    contact: "Contact",
    contactText: "Questions and ideas? Write to us.",
    footer: "Your digital co-rider",
    legal: "Legal",
    terms: "Terms of use",
    privacy: "Privacy policy",
    deleteAcc: "Delete account",
    follow: "Follow us",
    rights: "All rights reserved.",
    owner: "The RideMind name and logo belong to the app's creator.",
  },
  es: {
    download: "Descargar",
    tagline: "Tu copiloto digital",
    h1: "Tú conduces. Nosotros nos encargamos del resto.",
    sub: "Rutas, combustible, mantenimientos, tiempo y datos del motor en vivo vía OBD. Y tu Grupo, para organizar salidas juntos.",
    android: "Descargar para Android",
    ios: "Descargar para iOS",
    weather: "Tiempo a 10 días, con una nota para cada hora de salida",
    alt: "Moto en una carretera de montaña de noche",
    numbers: "Tu moto en números",
    stats: ["Kilómetros totales", "por 100 km", "coste / km"],
    what: "Qué hace RideMind",
    h2a: "Toda tu moto,",
    h2b: "en una sola app.",
    features: [
      ["Registro de rutas", "Ruta, kilómetros, velocidad e inclinación. Cada salida se guarda con GPS, y la detección de caídas con SOS es siempre gratis."],
      ["Consumo de combustible", "Registra repostajes y ve el consumo real, la autonomía y el coste por kilómetro."],
      ["Garaje y recordatorios", "Cada revisión con trabajos, recambios y gastos, y recordatorios de ITV, impuesto, seguro y mantenimiento."],
      ["Conexión OBD", "Indicadores en vivo de RPM, temperaturas, batería y códigos de avería, con un adaptador OBD compatible, para ver todo el motor. En Pro."],
      ["Tiempo para rodar", "Previsión a 10 días con una nota para cada hora, para elegir cuándo salir."],
      ["Tu semana", "Un objetivo semanal y la tarjeta «Mi semana» para compartir tus kilómetros en una Story."],
    ],
    crewBadge: "Para moteros de 18+",
    socialTitle: "RideMind Grupo",
    socialText: "Crea tu perfil, encuentra moteros de tu zona y organiza salidas con tu grupo sin salir de la app.",
    crewItems: [
      ["Grupos", "Cerrados con código de invitación, o abiertos a los moteros de tu zona."],
      ["Salidas", "Punto de encuentro, destino, tiempo y categoría (tranquila, off-road, touring). Todos responden «Voy» o «Quizá»."],
      ["Encuentra moteros", "Búsqueda en tu zona. Solo apareces si tú lo permites."],
      ["Mensajes entre amigos", "Chat entre amigos. Los mensajes se borran automáticamente a los 7 días."],
      ["Notificaciones", "Para solicitudes de amistad, nuevas salidas y cancelaciones."],
      ["Seguridad de la comunidad", "Denunciar y bloquear usuarios, y borrar tu perfil por completo cuando quieras."],
    ],
    proLabel: "RideMind Pro",
    proTitle: "Un Pro, un solo pago.",
    proText: "7,29 € pago único, con 3 días de prueba gratis. Sin suscripción.",
    proFree: "Gratis",
    proFreeItems: ["5 salidas guardadas al mes", "Una moto en el garaje", "Combustible, mantenimiento, recordatorios y tiempo", "SOS, detección de caídas y Grupo"],
    proPro: "Pro",
    proProItems: ["Conexión OBD y todos los indicadores", "Salidas ilimitadas y gráfico de salida", "Varias motos", "Copia de seguridad en la nube"],
    contact: "Contacto",
    contactText: "¿Preguntas e ideas? Escríbenos.",
    footer: "Tu copiloto digital",
    legal: "Legal",
    terms: "Condiciones de uso",
    privacy: "Política de privacidad",
    deleteAcc: "Eliminar cuenta",
    follow: "Síguenos",
    rights: "Todos los derechos reservados.",
    owner: "El nombre y el logotipo de RideMind pertenecen al creador de la app.",
  },
} as const;

const statValues = [
  { value: "4.289", unit: "km" },
  { value: "2,6", unit: "L" },
  { value: "0,27", unit: "€" },
];
const icons = [RouteIcon, Fuel, Wrench, Gauge, CloudSun, Target];
// Το ίδιο εικονίδιο «Παρέα» με την κάρτα της εφαρμογής
function CrewIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17" cy="9" r="2.8" /><path d="M16 14.2a5.5 5.5 0 0 1 5.5 5.8" />
    </svg>
  );
}
const crewIcons = [Users, MapPin, Search, MessageCircle, Bell, ShieldCheck];

// Σελίδα «Έρχεται σύντομα»: για να επιστρέψει αυτή αντί της κανονικής σελίδας, COMING_SOON = true.
const COMING_SOON = false;

function ComingSoon() {
  return (
    <main lang="el" className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
        <img src={LOGO} alt="RideMind" width={112} height={112} className="h-28 w-28 rounded-3xl shadow-glow" />
        <span className="font-display text-5xl font-black italic leading-none tracking-tight">
          RIDE<span className="text-primary">MIND</span>
        </span>
        <h1 className="text-xl font-bold uppercase tracking-[0.2em] text-primary">Έρχεται σύντομα</h1>
      </div>
      <footer className="border-t border-border px-6 py-6 text-center text-sm text-muted-foreground">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <li><a href="/terms.html" className="hover:text-primary">Όροι χρήσης</a></li>
          <li><a href="/privacy.html" className="hover:text-primary">Πολιτική απορρήτου</a></li>
        </ul>
        <p className="mt-3">© 2026 RideMind</p>
      </footer>
    </main>
  );
}

function Index() {
  if (COMING_SOON) return <ComingSoon />;
  return <FullSite />;
}

function FullSite() {
  const [lang, setLang] = useState<Lang>("el");
  const c = t[lang];

  return (
    <main lang={lang} className="min-h-screen bg-background">
      <section className="relative flex min-h-[92vh] items-end overflow-hidden">
        <img src={hero} alt={c.alt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-fade" />
        <nav className="absolute top-0 left-0 right-0 border-b border-border bg-background/60 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 py-4">
            <span className="font-display text-2xl font-black italic tracking-tight">
              RIDE<span className="text-primary">MIND</span>
            </span>
            <div className="flex items-center gap-3">
              <div className="flex rounded-full border border-border bg-card p-1 text-xs font-bold">
                {(["el", "en", "es"] as Lang[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    aria-pressed={lang === l}
                    className={`rounded-full px-3 py-1 uppercase transition-colors ${lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {l === "el" ? "ΕΛ" : l}
                  </button>
                ))}
              </div>
              <a href="#download" className="hidden rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 sm:inline-block">
                {c.download}
              </a>
            </div>
          </div>
        </nav>
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-16">
          <p className="section-label mb-6 text-primary">{c.tagline}</p>
          <h1 className="max-w-3xl font-display text-5xl font-black italic leading-[1.02] tracking-tight md:text-7xl">{c.h1}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{c.sub}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              id="download"
              href={PLAY_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-bold text-primary-foreground shadow-glow transition-transform hover:scale-105"
            >
              <Play className="h-5 w-5 fill-current" /> {c.android}
            </a>
            <a
              href={APP_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary bg-card px-7 py-4 font-bold text-foreground transition-transform hover:scale-105"
            >
              <Apple className="h-5 w-5 fill-current text-primary" /> {c.ios}
            </a>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <CloudSun className="h-4 w-4 text-primary" /> {c.weather}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="section-label">{c.numbers}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {statValues.map(({ value, unit }, i) => (
            <div key={i} className="card-stat p-6">
              <p className="font-display text-5xl font-black italic tracking-tight">
                {value}
                <span className="ml-1 text-2xl font-bold not-italic text-muted-foreground">{unit}</span>
              </p>
              <p className="mt-2 text-sm font-semibold text-muted-foreground">{c.stats[i]}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-16">
        <p className="section-label">{c.what}</p>
        <h2 className="mt-6 font-display text-3xl font-black italic tracking-tight md:text-5xl">
          {c.h2a}<br /><span className="text-primary">{c.h2b}</span>
        </h2>
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {c.features.map(([title, text], i) => {
            const Icon = icons[i] ?? RouteIcon;
            return (
              <div key={i} className="card-stat p-8 transition-colors hover:border-primary/60">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold italic">{title}</h3>
                <p className="mt-2 text-muted-foreground">{text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="crew" className="mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-3xl border border-[#ff7a1a]/50 bg-[#181b22] p-8 text-[#f2f3f5] md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#ff7a1a] text-[#111]">
              <CrewIcon className="h-7 w-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff9a4d]">{c.crewBadge}</span>
              <h3 className="mt-1 font-display text-2xl font-black italic">{c.socialTitle}</h3>
              <p className="mt-2 max-w-2xl text-[#a3a9b5]">{c.socialText}</p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.crewItems.map(([title, text], i) => {
              const Icon = crewIcons[i] ?? CrewIcon;
              return (
                <div key={i} className="rounded-2xl border border-[#2a2f3a] bg-[#11141a] p-5">
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff7a1a]/15 text-[#ff9a4d]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-lg font-bold italic">{title}</h4>
                  <p className="mt-1 text-sm text-[#a3a9b5]">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pro" className="mx-auto max-w-6xl px-6 pb-16">
        <p className="section-label">{c.proLabel}</p>
        <h2 className="mt-6 font-display text-3xl font-black italic tracking-tight md:text-5xl">{c.proTitle}</h2>
        <p className="mt-3 text-lg text-muted-foreground">{c.proText}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {([[c.proFree, c.proFreeItems, false], [c.proPro, c.proProItems, true]] as const).map(([name, items, hi]) => (
            <div key={name} className={`card-stat p-8 ${hi ? "border-primary/60" : ""}`}>
              <h3 className={`font-display text-2xl font-black italic ${hi ? "text-primary" : ""}`}>{name}</h3>
              <ul className="mt-5 space-y-3">
                {items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-muted-foreground">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" /> {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-24">
        <p className="section-label">{c.contact}</p>
        <div className="mt-8 card-stat flex flex-col gap-4 p-8 md:flex-row md:items-center md:justify-between">
          <p className="text-lg text-muted-foreground">{c.contactText}</p>
          <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground transition-transform hover:scale-105">
            <Mail className="h-5 w-5" /> {EMAIL}
          </a>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={LOGO} alt="RideMind" width={44} height={44} className="h-11 w-11 shrink-0 rounded-xl" />
              <div>
                <span className="block font-display text-2xl font-black italic leading-none">RIDE<span className="text-primary">MIND</span></span>
                <p className="mt-1.5 text-sm text-muted-foreground">{c.footer}</p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{c.legal}</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="/terms.html" className="hover:text-primary">{c.terms}</a></li>
              <li><a href="/privacy.html" className="hover:text-primary">{c.privacy}</a></li>
              <li><a href="/delete-account.html" className="hover:text-primary">{c.deleteAcc}</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{c.contact}</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href={`mailto:${EMAIL}`} className="hover:text-primary">{EMAIL}</a></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{c.follow}</p>
            <div className="mt-4 flex gap-3">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram @ridemind.eu" title="Instagram"
                className="inline-grid h-11 w-11 place-items-center rounded-full border border-border text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
                </svg>
              </a>
              <a href={TIKTOK} target="_blank" rel="noopener noreferrer" aria-label="TikTok @ridemind.eu" title="TikTok"
                className="inline-grid h-11 w-11 place-items-center rounded-full border border-border text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                <Music2 className="h-[22px] w-[22px]" aria-hidden="true" />
              </a>
              <a href={SPOTIFY} target="_blank" rel="noopener noreferrer" aria-label="Spotify" title="Spotify"
                className="inline-grid h-11 w-11 place-items-center rounded-full border border-border text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                <Headphones className="h-[22px] w-[22px]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-border px-6 py-5 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <span className="inline-flex items-center gap-2">
            <img src={LOGO} alt="" width={20} height={20} className="h-5 w-5 rounded-md" />
            © {new Date().getFullYear()} RideMind. {c.rights}
          </span>
          <span>{c.owner}</span>
        </div>
      </footer>
    </main>
  );
}
