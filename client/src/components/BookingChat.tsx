/**
 * BookingChat — AI Booking Widget for Friseursalon Bella
 * Warm Atelier design: terracotta primary, cream background, organic rounded shapes
 * Demo mode: simulates AI responses without backend
 */

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const demoResponses = [
  `Willkommen bei Friseursalon Bella! \u{1F44B} Ich bin Ihr KI-Buchungsassistent. Wie kann ich Ihnen helfen?\n\nSie k\u00f6nnen z.B. sagen:\n\u2022 Ich m\u00f6chte einen Termin f\u00fcr Mittwoch\n\u2022 Was kostet ein Balayage?\n\u2022 Habt ihr am Samstag noch frei?`,
  "Gerne helfe ich Ihnen bei der Terminbuchung! Für welchen Service interessieren Sie sich?\n\n• Damenschnitt (ab 45 €)\n• Herrenschnitt (ab 28 €)\n• Balayage/Highlights (ab 95 €)\n• Coloration (ab 55 €)\n• Hochzeitsfrisur (ab 120 €)",
  "Perfekt! Ich schaue nach freien Terminen... 📅\n\nDiese Woche haben wir noch Verfügbarkeit:\n• Mittwoch, 14:00 – bei Isabella\n• Donnerstag, 10:30 – bei Sarah\n• Freitag, 16:00 – bei Marie\n\nWelcher Termin passt Ihnen am besten?",
  "Wunderbar! Ich trage Sie für den Termin ein. Darf ich noch Ihren Namen und Ihre Telefonnummer notieren, damit wir Sie 24h vorher erinnern können?",
  "Vielen Dank! Ihr Termin ist bestätigt. ✅\n\nSie erhalten eine Bestätigung per WhatsApp. Wir freuen uns auf Ihren Besuch!\n\n📍 Gerresheimer Landstraße 89, 40627 Düsseldorf-Unterbach",
];

export default function BookingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [responseIndex, setResponseIndex] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages([{ role: "assistant", content: demoResponses[0] }]);
        setIsTyping(false);
        setResponseIndex(1);
      }, 1200);
    }
  }, [isOpen]);

  const sendMessage = () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setInput("");
    const newMessages: Message[] = [...messages, { role: "user", content: userMsg }];
    setMessages(newMessages);
    setIsTyping(true);

    setTimeout(() => {
      const reply = demoResponses[responseIndex] || demoResponses[demoResponses.length - 1];
      setMessages([...newMessages, { role: "assistant", content: reply }]);
      setIsTyping(false);
      setResponseIndex((prev) => Math.min(prev + 1, demoResponses.length - 1));
    }, 1500 + Math.random() * 1000);
  };

  return (
    <>
      {/* Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-primary/90 transition-colors hover:shadow-xl"
            aria-label="KI-Buchungsassistent öffnen"
          >
            <MessageCircle className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[calc(100vh-2rem)] bg-card rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-border"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-primary flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-lg">
                  ✂️
                </div>
                <div>
                  <p className="font-semibold text-primary-foreground text-sm">Bella Buchungsassistent</p>
                  <p className="text-xs text-primary-foreground/70">Online — antwortet sofort</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                aria-label="Schließen"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-secondary text-foreground rounded-br-md"
                        : "bg-primary text-primary-foreground rounded-bl-md"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-primary text-primary-foreground px-4 py-2.5 rounded-2xl rounded-bl-md text-sm">
                    <span className="inline-flex gap-1">
                      <span className="w-1.5 h-1.5 bg-primary-foreground/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-primary-foreground/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-primary-foreground/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="Nachricht eingeben..."
                  className="flex-1 px-4 py-2.5 bg-secondary border-0 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground"
                  disabled={isTyping}
                />
                <button
                  onClick={sendMessage}
                  disabled={isTyping || !input.trim()}
                  className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center transition-opacity disabled:opacity-40"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-center text-[10px] text-muted-foreground mt-2">
                KI-Buchung powered by{" "}
                <a href="https://buddiapp.de" target="_blank" rel="noopener" className="text-primary hover:underline">
                  Buddi
                </a>
                {" "}— Familienrabatte
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
