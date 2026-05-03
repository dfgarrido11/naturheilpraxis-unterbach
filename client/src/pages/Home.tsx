import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Leaf, Clock, Phone, MapPin, Mail, Star, ChevronDown,
  Heart, Shield, Sparkles, ArrowRight, Menu, X, Globe,
  MessageCircle, Send, Bot, User
} from "lucide-react";

/* ── Design: Warm Atelier — Naturheilpraxis Unterbach ──
   Palette: Terracotta #C4704B, Cream #FDF6EC, Espresso #3B2A1F,
            Sage #8B9E7C, Gold #C9A96E, Warm White #FAF7F2
   Fonts: Playfair Display (headings), DM Sans (body)
   Mood: Serene, holistic, trustworthy, warm, professional
*/

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310419663030501357/U62RDtkuNopuV8KCQALHh9/wellness-hero-YwQhwDFqV6imjxcXJQboP8.webp";
const TREATMENT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310419663030501357/U62RDtkuNopuV8KCQALHh9/wellness-treatment-EyGZs5NRP99kJLsQWm2Q8G.webp";
const HERBS_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310419663030501357/U62RDtkuNopuV8KCQALHh9/wellness-herbs-MLoygBpqALXFMrq9UZtfJ8.webp";
const MEDITATION_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310419663030501357/U62RDtkuNopuV8KCQALHh9/wellness-meditation-oXebRQ6EvaQT7VLNb9cTZW.webp";

// ── Language system ──
const translations = {
  de: {
    nav: { services: "Leistungen", about: "Über uns", philosophy: "Philosophie", reviews: "Bewertungen", contact: "Kontakt" },
    hero: {
      tagline: "Naturheilpraxis Unterbach",
      headline: "Ganzheitliche Heilung\nfür Körper & Seele",
      sub: "Seit über 15 Jahren begleiten wir Sie auf Ihrem Weg zu natürlicher Gesundheit — mit bewährten Methoden der Naturheilkunde, individueller Betreuung und einem ganzheitlichen Ansatz.",
      cta: "Termin vereinbaren",
      cta2: "Unsere Leistungen"
    },
    services: {
      title: "Unsere Leistungen",
      sub: "Individuelle Therapien für Ihr Wohlbefinden",
      items: [
        { name: "Akupunktur", desc: "Traditionelle chinesische Medizin zur Schmerzlinderung und Harmonisierung des Energieflusses.", duration: "60 Min.", price: "85 €" },
        { name: "Schröpftherapie", desc: "Durchblutungsfördernde Behandlung bei Verspannungen, Rückenschmerzen und Migräne.", duration: "45 Min.", price: "65 €" },
        { name: "Phytotherapie", desc: "Pflanzenheilkunde mit individuell abgestimmten Kräutermischungen und Tinkturen.", duration: "30 Min.", price: "55 €" },
        { name: "Klassische Homöopathie", desc: "Ganzheitliche Analyse und Behandlung nach den Prinzipien von Samuel Hahnemann.", duration: "90 Min.", price: "120 €" },
        { name: "Physiotherapie", desc: "Manuelle Therapie, Krankengymnastik und Rehabilitation nach Verletzungen.", duration: "50 Min.", price: "75 €" },
        { name: "Entspannungstherapie", desc: "Progressive Muskelentspannung, Atemübungen und geführte Meditation.", duration: "60 Min.", price: "70 €" },
        { name: "Ernährungsberatung", desc: "Individuelle Ernährungspläne basierend auf Ihren gesundheitlichen Bedürfnissen.", duration: "45 Min.", price: "60 €" },
        { name: "Erstanamnese", desc: "Ausführliches Erstgespräch mit ganzheitlicher Gesundheitsanalyse und Therapieplan.", duration: "120 Min.", price: "150 €" }
      ]
    },
    about: {
      title: "Über unsere Praxis",
      sub: "Ein Ort der Ruhe und Heilung in Düsseldorf-Unterbach",
      text1: "Unsere Naturheilpraxis liegt im Herzen von Unterbach, eingebettet in eine ruhige Wohngegend mit direktem Zugang zur Natur. Seit 2010 bieten wir unseren Patienten einen geschützten Raum, in dem Heilung auf natürliche Weise geschehen kann.",
      text2: "Unser Team besteht aus erfahrenen Heilpraktikern und Therapeuten, die sich regelmäßig weiterbilden und die neuesten Erkenntnisse der Naturheilkunde mit bewährten traditionellen Methoden verbinden.",
      stats: [
        { num: "15+", label: "Jahre Erfahrung" },
        { num: "3.200+", label: "Zufriedene Patienten" },
        { num: "8", label: "Therapiemethoden" },
        { num: "4,9", label: "Google Bewertung" }
      ]
    },
    philosophy: {
      title: "Unsere Philosophie",
      sub: "Der Mensch im Mittelpunkt",
      principles: [
        { icon: "heart", title: "Ganzheitlicher Ansatz", desc: "Wir betrachten den Menschen als Einheit von Körper, Geist und Seele. Jede Behandlung berücksichtigt alle Ebenen Ihres Wohlbefindens." },
        { icon: "shield", title: "Natürliche Heilkraft", desc: "Wir vertrauen auf die Selbstheilungskräfte des Körpers und unterstützen diese mit sanften, natürlichen Methoden — ohne unnötige Medikamente." },
        { icon: "sparkles", title: "Individuelle Betreuung", desc: "Kein Patient ist wie der andere. Wir nehmen uns Zeit für Sie und entwickeln einen maßgeschneiderten Therapieplan für Ihre Bedürfnisse." }
      ]
    },
    reviews: {
      title: "Das sagen unsere Patienten",
      items: [
        { name: "Maria S.", text: "Nach Jahren chronischer Rückenschmerzen hat mir die Kombination aus Akupunktur und Schröpftherapie endlich Linderung gebracht. Ich bin so dankbar!", rating: 5 },
        { name: "Thomas K.", text: "Die Erstanamnese war unglaublich gründlich. Zum ersten Mal hatte ich das Gefühl, dass jemand wirklich zuhört und meine Beschwerden ernst nimmt.", rating: 5 },
        { name: "Ayşe D.", text: "Als Expat-Familie fühlen wir uns hier sehr willkommen. Die Praxis bietet auch Beratung auf Englisch an — das war für uns entscheidend.", rating: 5 },
        { name: "Klaus W.", text: "Die Phytotherapie hat meine Schlafprobleme deutlich verbessert. Die Kräutermischungen sind individuell und wirken sanft aber effektiv.", rating: 5 }
      ]
    },
    contact: {
      title: "Kontakt & Anfahrt",
      sub: "Wir freuen uns auf Sie",
      address: "Gerresheimer Landstr. 89\n40627 Düsseldorf-Unterbach",
      phone: "+49 211 123 4567",
      email: "info@naturheilpraxis-unterbach.de",
      hours: "Mo–Fr: 8:00–18:00\nSa: 9:00–13:00\nSo: Geschlossen",
      hoursTitle: "Öffnungszeiten",
      cta: "Jetzt Termin vereinbaren"
    },
    footer: {
      impressum: "Impressum",
      datenschutz: "Datenschutz",
      agb: "AGB",
      partner: "Partner von Buddi — Familienrabatte",
      copy: "© 2026 Naturheilpraxis Unterbach. Alle Rechte vorbehalten."
    },
    cookie: {
      text: "Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung zu bieten.",
      accept: "Akzeptieren",
      decline: "Ablehnen",
      more: "Mehr erfahren"
    },
    chat: {
      title: "Termin buchen",
      subtitle: "KI-Assistent",
      placeholder: "Nachricht eingeben...",
      greeting: "Willkommen in der Naturheilpraxis Unterbach! 🌿 Wie kann ich Ihnen helfen? Ich kann Ihnen bei der Terminbuchung, Informationen zu unseren Leistungen oder allgemeinen Fragen behilflich sein.",
      responses: [
        "Gerne helfe ich Ihnen bei der Terminvereinbarung! Welche Behandlung interessiert Sie? Wir bieten Akupunktur, Schröpftherapie, Phytotherapie, Homöopathie, Physiotherapie, Entspannungstherapie und Ernährungsberatung an.",
        "Für einen Ersttermin empfehle ich unsere Erstanamnese (120 Min., 150 €). Dabei erstellen wir gemeinsam einen individuellen Therapieplan. Soll ich einen Termin für Sie vormerken?",
        "Selbstverständlich! Unsere Praxis ist Mo–Fr von 8:00 bis 18:00 Uhr und Sa von 9:00 bis 13:00 Uhr geöffnet. Der nächste freie Termin wäre am Dienstag um 10:00 Uhr. Passt Ihnen das?"
      ]
    }
  },
  en: {
    nav: { services: "Services", about: "About", philosophy: "Philosophy", reviews: "Reviews", contact: "Contact" },
    hero: {
      tagline: "Naturheilpraxis Unterbach",
      headline: "Holistic Healing\nfor Body & Soul",
      sub: "For over 15 years, we have been guiding you on your path to natural health — with proven naturopathic methods, individual care, and a holistic approach.",
      cta: "Book Appointment",
      cta2: "Our Services"
    },
    services: {
      title: "Our Services",
      sub: "Individual therapies for your well-being",
      items: [
        { name: "Acupuncture", desc: "Traditional Chinese Medicine for pain relief and harmonizing energy flow.", duration: "60 min", price: "€85" },
        { name: "Cupping Therapy", desc: "Circulation-promoting treatment for tension, back pain, and migraines.", duration: "45 min", price: "€65" },
        { name: "Phytotherapy", desc: "Herbal medicine with individually tailored herbal blends and tinctures.", duration: "30 min", price: "€55" },
        { name: "Classical Homeopathy", desc: "Holistic analysis and treatment according to Samuel Hahnemann's principles.", duration: "90 min", price: "€120" },
        { name: "Physiotherapy", desc: "Manual therapy, therapeutic exercises, and post-injury rehabilitation.", duration: "50 min", price: "€75" },
        { name: "Relaxation Therapy", desc: "Progressive muscle relaxation, breathing exercises, and guided meditation.", duration: "60 min", price: "€70" },
        { name: "Nutritional Counseling", desc: "Individual nutrition plans based on your health needs.", duration: "45 min", price: "€60" },
        { name: "Initial Consultation", desc: "Comprehensive first consultation with holistic health analysis and therapy plan.", duration: "120 min", price: "€150" }
      ]
    },
    about: {
      title: "About Our Practice",
      sub: "A place of calm and healing in Düsseldorf-Unterbach",
      text1: "Our naturopathic practice is located in the heart of Unterbach, nestled in a quiet residential area with direct access to nature. Since 2010, we have been offering our patients a protected space where healing can happen naturally.",
      text2: "Our team consists of experienced naturopaths and therapists who regularly continue their education and combine the latest findings in naturopathy with proven traditional methods.",
      stats: [
        { num: "15+", label: "Years Experience" },
        { num: "3,200+", label: "Happy Patients" },
        { num: "8", label: "Therapy Methods" },
        { num: "4.9", label: "Google Rating" }
      ]
    },
    philosophy: {
      title: "Our Philosophy",
      sub: "The person at the center",
      principles: [
        { icon: "heart", title: "Holistic Approach", desc: "We see each person as a unity of body, mind, and soul. Every treatment considers all levels of your well-being." },
        { icon: "shield", title: "Natural Healing Power", desc: "We trust in the body's self-healing powers and support them with gentle, natural methods — without unnecessary medication." },
        { icon: "sparkles", title: "Individual Care", desc: "No patient is the same. We take time for you and develop a customized therapy plan for your needs." }
      ]
    },
    reviews: {
      title: "What Our Patients Say",
      items: [
        { name: "Maria S.", text: "After years of chronic back pain, the combination of acupuncture and cupping therapy finally brought me relief. I am so grateful!", rating: 5 },
        { name: "Thomas K.", text: "The initial consultation was incredibly thorough. For the first time, I felt that someone truly listens and takes my complaints seriously.", rating: 5 },
        { name: "Ayşe D.", text: "As an expat family, we feel very welcome here. The practice also offers consultations in English — that was decisive for us.", rating: 5 },
        { name: "Klaus W.", text: "The phytotherapy has significantly improved my sleep problems. The herbal blends are individual and work gently but effectively.", rating: 5 }
      ]
    },
    contact: {
      title: "Contact & Directions",
      sub: "We look forward to seeing you",
      address: "Gerresheimer Landstr. 89\n40627 Düsseldorf-Unterbach",
      phone: "+49 211 123 4567",
      email: "info@naturheilpraxis-unterbach.de",
      hours: "Mon–Fri: 8:00–18:00\nSat: 9:00–13:00\nSun: Closed",
      hoursTitle: "Opening Hours",
      cta: "Book Appointment Now"
    },
    footer: {
      impressum: "Legal Notice",
      datenschutz: "Privacy Policy",
      agb: "Terms",
      partner: "Partner of Buddi — Family Discounts",
      copy: "© 2026 Naturheilpraxis Unterbach. All rights reserved."
    },
    cookie: {
      text: "We use cookies to provide you with the best possible experience.",
      accept: "Accept",
      decline: "Decline",
      more: "Learn more"
    },
    chat: {
      title: "Book Appointment",
      subtitle: "AI Assistant",
      placeholder: "Type a message...",
      greeting: "Welcome to Naturheilpraxis Unterbach! 🌿 How can I help you? I can assist with appointment booking, information about our services, or general questions.",
      responses: [
        "I'd be happy to help you book an appointment! Which treatment are you interested in? We offer acupuncture, cupping therapy, phytotherapy, homeopathy, physiotherapy, relaxation therapy, and nutritional counseling.",
        "For a first visit, I recommend our Initial Consultation (120 min, €150). We'll create an individual therapy plan together. Shall I reserve a time for you?",
        "Of course! Our practice is open Mon–Fri 8:00–18:00 and Sat 9:00–13:00. The next available appointment would be Tuesday at 10:00. Does that work for you?"
      ]
    }
  }
};

type Lang = "de" | "en";

// ── Smooth scroll helper ──
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

// ── Cookie Banner ──
function CookieBanner({ t }: { t: typeof translations.de }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const accepted = localStorage.getItem("cookies_accepted");
    if (!accepted) setShow(true);
  }, []);
  if (!show) return null;
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-[#3B2A1F] text-[#FDF6EC] shadow-2xl"
    >
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm font-['DM_Sans']">{t.cookie.text}</p>
        <div className="flex gap-2">
          <Button
            size="sm"
            className="bg-[#C4704B] hover:bg-[#a85d3d] text-white font-['DM_Sans']"
            onClick={() => { localStorage.setItem("cookies_accepted", "true"); setShow(false); }}
          >
            {t.cookie.accept}
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="border-[#FDF6EC]/30 text-[#FDF6EC] hover:bg-[#FDF6EC]/10 font-['DM_Sans']"
            onClick={() => { localStorage.setItem("cookies_accepted", "false"); setShow(false); }}
          >
            {t.cookie.decline}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Chat Widget ──
function ChatWidget({ t }: { t: typeof translations.de }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [responseIdx, setResponseIdx] = useState(0);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "bot", text: t.chat.greeting }]);
    }
  }, [open, messages.length, t.chat.greeting]);

  function handleSend() {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMsg }]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: t.chat.responses[responseIdx % t.chat.responses.length] }
      ]);
      setResponseIdx((i) => i + 1);
    }, 1200);
  }

  return (
    <>
      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#C4704B] text-white shadow-xl flex items-center justify-center hover:bg-[#a85d3d] transition-colors"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] bg-[#FAF7F2] rounded-2xl shadow-2xl border border-[#C4704B]/20 overflow-hidden flex flex-col"
            style={{ height: "480px" }}
          >
            {/* Header */}
            <div className="bg-[#3B2A1F] text-[#FDF6EC] px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C4704B] flex items-center justify-center">
                <Leaf size={20} />
              </div>
              <div>
                <p className="font-['Playfair_Display'] font-semibold text-sm">{t.chat.title}</p>
                <p className="text-xs opacity-70 font-['DM_Sans']">{t.chat.subtitle}</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-[#8B9E7C]/20 flex items-center justify-center shrink-0 mt-1">
                      <Bot size={14} className="text-[#8B9E7C]" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm font-['DM_Sans'] leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[#C4704B] text-white rounded-br-md"
                        : "bg-white text-[#3B2A1F] border border-[#C4704B]/10 rounded-bl-md"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-7 h-7 rounded-full bg-[#C4704B]/20 flex items-center justify-center shrink-0 mt-1">
                      <User size={14} className="text-[#C4704B]" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-[#C4704B]/10 bg-white">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder={t.chat.placeholder}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#FAF7F2] text-sm font-['DM_Sans'] text-[#3B2A1F] placeholder:text-[#3B2A1F]/40 border border-[#C4704B]/10 focus:outline-none focus:border-[#C4704B]/30"
                />
                <button
                  onClick={handleSend}
                  className="w-10 h-10 rounded-xl bg-[#C4704B] text-white flex items-center justify-center hover:bg-[#a85d3d] transition-colors"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ── Main Page ──
export default function Home() {
  const [lang, setLang] = useState<Lang>("de");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.12 } }
  };

  const iconMap: Record<string, React.ReactNode> = {
    heart: <Heart size={28} className="text-[#C4704B]" />,
    shield: <Shield size={28} className="text-[#C4704B]" />,
    sparkles: <Sparkles size={28} className="text-[#C4704B]" />
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#3B2A1F] font-['DM_Sans']">
      {/* ── NAVBAR ── */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? "bg-[#FAF7F2]/95 backdrop-blur-md shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between py-4">
          <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2">
            <Leaf size={24} className="text-[#C4704B]" />
            <span className="font-['Playfair_Display'] font-bold text-lg tracking-tight">Naturheilpraxis</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {Object.entries(t.nav).map(([key, label]) => (
              <button
                key={key}
                onClick={() => scrollTo(key)}
                className="text-sm font-medium hover:text-[#C4704B] transition-colors"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => setLang(lang === "de" ? "en" : "de")}
              className="flex items-center gap-1.5 text-sm font-medium text-[#C4704B] hover:text-[#a85d3d] transition-colors"
            >
              <Globe size={16} />
              {lang === "de" ? "EN" : "DE"}
            </button>
            <Button
              onClick={() => scrollTo("contact")}
              className="bg-[#C4704B] hover:bg-[#a85d3d] text-white font-['DM_Sans'] rounded-xl px-5"
            >
              {t.hero.cta}
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <button onClick={() => setLang(lang === "de" ? "en" : "de")} className="text-[#C4704B]">
              <Globe size={20} />
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-[#3B2A1F]">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#FAF7F2] border-t border-[#C4704B]/10 overflow-hidden"
            >
              <div className="container py-4 flex flex-col gap-3">
                {Object.entries(t.nav).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => { scrollTo(key); setMenuOpen(false); }}
                    className="text-left text-sm font-medium py-2 hover:text-[#C4704B] transition-colors"
                  >
                    {label}
                  </button>
                ))}
                <Button
                  onClick={() => { scrollTo("contact"); setMenuOpen(false); }}
                  className="bg-[#C4704B] hover:bg-[#a85d3d] text-white font-['DM_Sans'] rounded-xl mt-2"
                >
                  {t.hero.cta}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Naturheilpraxis" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3B2A1F]/85 via-[#3B2A1F]/60 to-transparent" />
        </div>
        <div className="relative container pt-24 pb-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-2xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-[#C4704B]/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 border border-[#C4704B]/30">
              <Leaf size={14} className="text-[#C9A96E]" />
              <span className="text-xs font-medium text-[#FDF6EC] tracking-wider uppercase">{t.hero.tagline}</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FDF6EC] leading-tight whitespace-pre-line mb-6">
              {t.hero.headline}
            </motion.h1>
            <motion.p variants={fadeUp} className="text-base sm:text-lg text-[#FDF6EC]/80 leading-relaxed mb-8 max-w-xl">
              {t.hero.sub}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Button
                onClick={() => scrollTo("contact")}
                className="bg-[#C4704B] hover:bg-[#a85d3d] text-white font-['DM_Sans'] rounded-xl px-8 py-6 text-base shadow-lg shadow-[#C4704B]/25"
              >
                {t.hero.cta}
                <ArrowRight size={18} className="ml-2" />
              </Button>
              <Button
                onClick={() => scrollTo("services")}
                variant="outline"
                className="border-[#FDF6EC]/30 text-[#FDF6EC] hover:bg-[#FDF6EC]/10 font-['DM_Sans'] rounded-xl px-8 py-6 text-base"
              >
                {t.hero.cta2}
              </Button>
            </motion.div>
          </motion.div>
        </div>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown size={28} className="text-[#FDF6EC]/50" />
        </motion.div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 bg-[#FDF6EC]">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-sm font-medium text-[#C4704B] tracking-wider uppercase mb-3">{t.services.sub}</motion.p>
            <motion.h2 variants={fadeUp} className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold">{t.services.title}</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.services.items.map((s, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Card className="bg-white border-[#C4704B]/8 hover:border-[#C4704B]/25 hover:shadow-lg transition-all duration-300 h-full group rounded-2xl">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="w-10 h-10 rounded-xl bg-[#C4704B]/10 flex items-center justify-center mb-4 group-hover:bg-[#C4704B]/20 transition-colors">
                      <Leaf size={18} className="text-[#C4704B]" />
                    </div>
                    <h3 className="font-['Playfair_Display'] font-semibold text-lg mb-2">{s.name}</h3>
                    <p className="text-sm text-[#3B2A1F]/60 leading-relaxed flex-1 mb-4">{s.desc}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-[#C4704B]/8">
                      <span className="flex items-center gap-1 text-xs text-[#3B2A1F]/50">
                        <Clock size={12} /> {s.duration}
                      </span>
                      <span className="font-['Playfair_Display'] font-bold text-[#C4704B]">{s.price}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24 bg-[#FAF7F2]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.p variants={fadeUp} className="text-sm font-medium text-[#C4704B] tracking-wider uppercase mb-3">{t.about.sub}</motion.p>
              <motion.h2 variants={fadeUp} className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold mb-6">{t.about.title}</motion.h2>
              <motion.p variants={fadeUp} className="text-[#3B2A1F]/70 leading-relaxed mb-4">{t.about.text1}</motion.p>
              <motion.p variants={fadeUp} className="text-[#3B2A1F]/70 leading-relaxed mb-8">{t.about.text2}</motion.p>
              <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {t.about.stats.map((s, i) => (
                  <div key={i} className="text-center p-4 rounded-xl bg-[#FDF6EC]">
                    <p className="font-['Playfair_Display'] text-2xl font-bold text-[#C4704B]">{s.num}</p>
                    <p className="text-xs text-[#3B2A1F]/50 mt-1">{s.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" as const }}
              className="grid grid-cols-2 gap-4"
            >
              <img src={TREATMENT_IMG} alt="Behandlung" className="rounded-2xl object-cover h-64 w-full shadow-lg" />
              <img src={HERBS_IMG} alt="Kräuter" className="rounded-2xl object-cover h-64 w-full shadow-lg mt-8" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section id="philosophy" className="py-24 bg-[#3B2A1F] text-[#FDF6EC] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={MEDITATION_IMG} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container relative">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-sm font-medium text-[#C9A96E] tracking-wider uppercase mb-3">{t.philosophy.sub}</motion.p>
            <motion.h2 variants={fadeUp} className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold">{t.philosophy.title}</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-8">
            {t.philosophy.principles.map((p, i) => (
              <motion.div key={i} variants={fadeUp} className="text-center p-8 rounded-2xl bg-[#FDF6EC]/5 backdrop-blur-sm border border-[#FDF6EC]/10 hover:bg-[#FDF6EC]/10 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-[#C4704B]/20 flex items-center justify-center mx-auto mb-5">
                  {iconMap[p.icon]}
                </div>
                <h3 className="font-['Playfair_Display'] font-semibold text-xl mb-3">{p.title}</h3>
                <p className="text-sm text-[#FDF6EC]/70 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" className="py-24 bg-[#FDF6EC]">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold">{t.reviews.title}</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.reviews.items.map((r, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Card className="bg-white border-[#C4704B]/8 h-full rounded-2xl hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: r.rating }).map((_, j) => (
                        <Star key={j} size={14} className="fill-[#C9A96E] text-[#C9A96E]" />
                      ))}
                    </div>
                    <p className="text-sm text-[#3B2A1F]/70 leading-relaxed mb-4 italic">"{r.text}"</p>
                    <p className="font-['Playfair_Display'] font-semibold text-sm">{r.name}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 bg-[#FAF7F2]">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeUp} className="text-sm font-medium text-[#C4704B] tracking-wider uppercase mb-3">{t.contact.sub}</motion.p>
            <motion.h2 variants={fadeUp} className="font-['Playfair_Display'] text-3xl sm:text-4xl font-bold">{t.contact.title}</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <motion.div variants={fadeUp} className="text-center p-8 rounded-2xl bg-[#FDF6EC]">
              <MapPin size={28} className="text-[#C4704B] mx-auto mb-4" />
              <h3 className="font-['Playfair_Display'] font-semibold mb-2">Adresse</h3>
              <p className="text-sm text-[#3B2A1F]/60 whitespace-pre-line">{t.contact.address}</p>
            </motion.div>
            <motion.div variants={fadeUp} className="text-center p-8 rounded-2xl bg-[#FDF6EC]">
              <Phone size={28} className="text-[#C4704B] mx-auto mb-4" />
              <h3 className="font-['Playfair_Display'] font-semibold mb-2">Telefon & E-Mail</h3>
              <p className="text-sm text-[#3B2A1F]/60">{t.contact.phone}</p>
              <p className="text-sm text-[#C4704B] mt-1">{t.contact.email}</p>
            </motion.div>
            <motion.div variants={fadeUp} className="text-center p-8 rounded-2xl bg-[#FDF6EC]">
              <Clock size={28} className="text-[#C4704B] mx-auto mb-4" />
              <h3 className="font-['Playfair_Display'] font-semibold mb-2">{t.contact.hoursTitle}</h3>
              <p className="text-sm text-[#3B2A1F]/60 whitespace-pre-line">{t.contact.hours}</p>
            </motion.div>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mt-12">
            <Button
              onClick={() => window.open(`tel:${t.contact.phone}`, "_self")}
              className="bg-[#C4704B] hover:bg-[#a85d3d] text-white font-['DM_Sans'] rounded-xl px-10 py-6 text-base shadow-lg shadow-[#C4704B]/25"
            >
              <Phone size={18} className="mr-2" />
              {t.contact.cta}
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#3B2A1F] text-[#FDF6EC] py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 pb-8 border-b border-[#FDF6EC]/10">
            <div className="flex items-center gap-2">
              <Leaf size={20} className="text-[#C4704B]" />
              <span className="font-['Playfair_Display'] font-bold">Naturheilpraxis Unterbach</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="hover:text-[#C4704B] transition-colors">{t.footer.impressum}</a>
              <a href="#" className="hover:text-[#C4704B] transition-colors">{t.footer.datenschutz}</a>
              <a href="#" className="hover:text-[#C4704B] transition-colors">{t.footer.agb}</a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#FDF6EC]/50">{t.footer.copy}</p>
            <a
              href="https://buddiapp.de"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-[#C9A96E] hover:text-[#C4704B] transition-colors bg-[#FDF6EC]/5 rounded-full px-4 py-1.5"
            >
              <Heart size={12} />
              {t.footer.partner}
            </a>
          </div>
        </div>
      </footer>

      {/* ── COOKIE BANNER ── */}
      <CookieBanner t={t} />

      {/* ── CHAT WIDGET ── */}
      <ChatWidget t={t} />
    </div>
  );
}
